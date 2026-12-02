import { chromium } from 'playwright-core'
import fs from 'node:fs'

const BASE = 'http://127.0.0.1:5173'
const OUT = 'shots/review'
fs.mkdirSync(OUT, { recursive: true })

const pages = [
  ['home', '/'],
  ['listing', '/c/vegetables'],
  ['product', '/p/tomatoes'],
  ['cart', '/cart'],
  ['checkout', '/checkout'],
  ['search', '/search?q=mango'],
  ['account', '/account'],
  ['orders', '/account/orders'],
  ['addresses', '/account/addresses'],
  ['lists', '/account/lists'],
  ['login', '/login'],
  ['order', '/order/HT2026V533'],
  ['offers', '/offers'],
  ['categories', '/categories'],
  ['faq', '/faq'],
  ['about', '/about'],
  ['404', '/nope'],
]

const widths = [390, 768, 1440]

const browser = await chromium.launch({ channel: 'chrome' })

for (const width of widths) {
  const ctx = await browser.newContext({
    viewport: { width, height: width === 1440 ? 900 : 844 },
    reducedMotion: 'reduce',
  })
  const page = await ctx.newPage()
  await page.addInitScript(() => {
    localStorage.setItem(
      'haat-cart',
      JSON.stringify({ state: { lines: [{ productId: 'tomatoes', variantId: 'tomatoes-v1', qty: 2 }, { productId: 'amul-taaza-milk', variantId: 'amul-taaza-milk-v2', qty: 1 }] }, version: 1 }),
    )
  })
  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(650)
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: false })
  }
  await ctx.close()
}

await browser.close()
console.log('captured', pages.length * widths.length, 'screens')
