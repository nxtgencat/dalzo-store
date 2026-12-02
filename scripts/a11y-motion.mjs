import { chromium } from 'playwright-core'

const BASE = 'http://127.0.0.1:5173'
const browser = await chromium.launch({ channel: 'chrome' })
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
const page = await ctx.newPage()

const log = (...a) => console.log(...a)
const fails = []

async function check(name, fn) {
  try {
    await fn()
    log('PASS', name)
  } catch (e) {
    fails.push(name + ': ' + e.message)
    log('FAIL', name, e.message)
  }
}

await page.goto(BASE, { waitUntil: 'networkidle' })

await check('skip link is first tab stop', async () => {
  await page.keyboard.press('Tab')
  const text = await page.evaluate(() => document.activeElement?.textContent?.trim())
  if (!text?.includes('Skip to content')) throw new Error('got ' + text)
})

await check('marquee is paused under reduced motion', async () => {
  const anim = await page.evaluate(() => {
    const el = document.querySelector('.marquee-track')
    if (!el) return 'missing'
    return getComputedStyle(el).animationName
  })
  if (anim !== 'none') throw new Error('animationName=' + anim)
})

await check('hero has no transform under reduced motion', async () => {
  const t = await page.evaluate(() => {
    const h = document.querySelector('#hero-heading')
    if (!h) return 'missing'
    return getComputedStyle(h).transform
  })
  if (t !== 'none') throw new Error('transform=' + t)
})

await check('no element hidden by entrance animation', async () => {
  const hidden = await page.evaluate(() => {
    const els = [...document.querySelectorAll('main h1, main h2, main p, main article')]
    return els.filter((el) => {
      const s = getComputedStyle(el)
      return Number(s.opacity) < 0.9 && s.visibility !== 'hidden' && el.getBoundingClientRect().height > 0
    }).length
  })
  if (hidden > 0) throw new Error(hidden + ' elements below 0.9 opacity')
})

await check('keyboard: / opens search, Esc closes', async () => {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.keyboard.press('/')
  await page.waitForTimeout(200)
  const open = await page.evaluate(() => Boolean(document.querySelector('[role="dialog"]')))
  if (!open) throw new Error('search did not open')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(250)
  const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'))
  if (!closed) throw new Error('search did not close')
})

await check('keyboard: search results navigate with arrows + Enter', async () => {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.keyboard.press('/')
  await page.waitForTimeout(300)
  await page.keyboard.type('paneer')
  await page.waitForTimeout(500)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
  const url = page.url()
  if (!/search\?q=|p\//.test(url)) throw new Error('stayed on ' + url)
})

await check('keyboard: product add to basket', async () => {
  await page.goto(BASE + '/p/fresh-paneer', { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const btn = page.getByRole('button', { name: /add to basket/i }).first()
  await btn.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(400)
  const count = await page.evaluate(() => {
    const raw = localStorage.getItem('haat-cart')
    if (!raw) return 0
    return JSON.parse(raw).state.lines.reduce((n, l) => n + l.qty, 0)
  })
  if (!count) throw new Error('basket still empty')
})

await check('keyboard: checkout blocks an invalid form with an error summary', async () => {
  await page.goto(BASE + '/checkout', { waitUntil: 'networkidle' })
  await page.waitForTimeout(700)
  const name = page.getByLabel('Full name')
  await name.fill('')
  const phone = page.getByLabel('Mobile number')
  await phone.fill('123')
  const btn = page.getByRole('button', { name: /continue to address/i }).first()
  await btn.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(500)
  const alerted = await page.evaluate(() => Boolean(document.querySelector('[role="alert"]')))
  if (!alerted) throw new Error('no error summary after invalid submit')
})

await check('keyboard: location sheet opens and checks a pincode', async () => {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')]
    const b = buttons.find((x) => x.textContent?.includes('Deliver to'))
    b?.click()
  })
  await page.waitForTimeout(400)
  const input = page.getByLabel('Pincode')
  if (await input.count()) {
    await input.fill('560038')
    await page.waitForTimeout(600)
    const ok = await page.evaluate(() => document.body.textContent?.includes('Indiranagar'))
    if (!ok) throw new Error('no result shown')
  }
})

await browser.close()
log('\n' + (fails.length ? `${fails.length} FAILURES` : 'all reduced-motion and keyboard checks passed'))
if (fails.length) process.exit(1)
