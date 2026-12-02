import { chromium } from 'playwright-core'

const BASE = 'http://127.0.0.1:5173'
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 360, height: 900 } })
await page.addInitScript(() => {
  localStorage.setItem(
    'haat-cart',
    JSON.stringify({ state: { lines: [{ productId: 'tomatoes', variantId: 'tomatoes-v1', qty: 2 }] }, version: 1 }),
  )
})

for (const path of ['/cart', '/account', '/account/orders']) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const offenders = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const out = []
    for (const el of document.querySelectorAll('*')) {
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      if (r.right > vw + 1 || r.left < -1) {
        const style = getComputedStyle(el)
        out.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || '').toString().slice(0, 110),
          left: Math.round(r.left),
          right: Math.round(r.right),
          w: Math.round(r.width),
          pos: style.position,
          overflowX: style.overflowX,
          depth: (() => {
            let d = 0
            let p = el
            while (p.parentElement) {
              d++
              p = p.parentElement
            }
            return d
          })(),
        })
      }
    }
    return out
  })
  console.log('\n== ' + path)
  for (const o of offenders.slice(0, 14)) {
    console.log(`${o.depth} ${o.tag}.${o.cls} [${o.left},${o.right}] w=${o.w} pos=${o.pos} ox=${o.overflowX}`)
  }
  if (!offenders.length) console.log('clean')
}

await browser.close()
