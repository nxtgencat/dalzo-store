import { chromium } from 'playwright-core'
import fs from 'node:fs'

const BASE = 'http://127.0.0.1:5173'
const OUT = 'shots/responsive'
fs.mkdirSync(OUT, { recursive: true })

const pages = [
  ['home', '/'],
  ['listing', '/c/vegetables'],
  ['product', '/p/tomatoes'],
  ['cart', '/cart'],
  ['checkout', '/checkout'],
  ['search', '/search?q=paneer'],
  ['account', '/account'],
  ['orders', '/account/orders'],
  ['login', '/login'],
  ['offers', '/offers'],
  ['categories', '/categories'],
  ['faq', '/faq'],
]

const widths = [360, 390, 768, 1024, 1440, 1920]
const browser = await chromium.launch({ channel: 'chrome' })
const results = []

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.addInitScript(() => {
    localStorage.setItem(
      'haat-cart',
      JSON.stringify({ state: { lines: [{ productId: 'tomatoes', variantId: 'tomatoes-v1', qty: 2 }] }, version: 1 }),
    )
  })
  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(700)
    const m = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
      h1: document.querySelector('h1')?.textContent?.slice(0, 40) ?? '(none)',
    }))
    const overflow = m.scroll > m.client + 1
    results.push({ width, name, overflow, scroll: m.scroll, client: m.client, h1: m.h1 })
    if (overflow) {
      await page.screenshot({ path: `${OUT}/${name}-${width}-overflow.png` })
    }
  }
  await page.close()
}

await browser.close()

const bad = results.filter((r) => r.overflow)
console.log(`checked ${results.length} page/width pairs`)
if (bad.length) {
  for (const b of bad) console.log(`OVERFLOW ${b.name}@${b.width}: ${b.scroll} > ${b.client}`)
} else {
  console.log('no horizontal overflow at any tested width')
}

const missingH1 = results.filter((r) => r.h1 === '(none)')
if (missingH1.length) console.log('no h1:', missingH1.map((r) => `${r.name}@${r.width}`).join(', '))
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(results, null, 2))
