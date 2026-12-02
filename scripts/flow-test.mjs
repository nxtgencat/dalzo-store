import { chromium } from 'playwright-core'

const BASE = 'http://127.0.0.1:5173'
const browser = await chromium.launch({ channel: 'chrome' })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()
const fails = []
const check = async (name, fn) => {
  try {
    await fn()
    console.log('PASS', name)
  } catch (e) {
    fails.push(name + ': ' + e.message)
    console.log('FAIL', name, '—', e.message)
  }
}

await page.goto(BASE, { waitUntil: 'networkidle' })

await check('browse a category and filter', async () => {
  await page.goto(BASE + '/c/vegetables', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const before = await page.locator('article').count()
  await page.getByRole('button', { name: '20% or more off' }).click()
  await page.waitForTimeout(900)
  const after = await page.locator('article').count()
  if (after === 0) throw new Error('filter returned nothing')
  if (after >= before) throw new Error(`filter did not narrow (${before} → ${after})`)
  const url = page.url()
  if (!url.includes('discount=20')) throw new Error('URL not synced: ' + url)
})

await check('sort by price ascending', async () => {
  await page.goto(BASE + '/c/vegetables?sort=price-asc', { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const prices = await page.evaluate(() =>
    [...document.querySelectorAll('article span.font-bold')]
      .map((el) => el.textContent)
      .filter((t) => t && t.startsWith('₹'))
      .slice(0, 4)
      .map((t) => Number(t.replace(/[₹,]/g, ''))),
  )
  const sorted = [...prices].sort((a, b) => a - b)
  if (JSON.stringify(prices) !== JSON.stringify(sorted)) {
    throw new Error('not sorted: ' + prices.join(','))
  }
})

await check('add product, change variant, then cart total updates', async () => {
  await page.goto(BASE + '/p/amul-taaza-milk', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: /^1 L/ }).click()
  await page.getByRole('button', { name: /add to basket/i }).first().click()
  await page.waitForTimeout(500)
  await page.goto(BASE + '/cart', { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('Taaza Toned Milk')) throw new Error('product missing from cart')
  if (!body.includes('1 L')) throw new Error('chosen variant not shown')
  if (!/₹\d/.test(body)) throw new Error('no price rendered')
})

await check('apply FRESH10 coupon', async () => {
  await page.goto(BASE + '/cart', { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  await page.getByLabel('Coupon code').fill('FRESH10')
  await page.getByRole('button', { name: 'Apply' }).click()
  await page.waitForTimeout(900)
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('FRESH10')) throw new Error('coupon not accepted')
  if (!/more to use FRESH10/.test(body)) throw new Error('no explanation for the refused coupon')
})

await check('invalid coupon shows an error, not a crash', async () => {
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent === 'Remove')
    btn?.click()
  })
  await page.waitForTimeout(400)
  await page.getByLabel('Coupon code').fill('NOPE123')
  await page.getByRole('button', { name: 'Apply' }).click()
  await page.waitForTimeout(900)
  const body = await page.evaluate(() => document.body.innerText)
  if (!/isn.t valid|expired/i.test(body)) throw new Error('no error message for a bad code')
})

await check('expired coupon is rejected with the right reason', async () => {
  await page.getByLabel('Coupon code').fill('EXPIRED50')
  await page.getByRole('button', { name: 'Apply' }).click()
  await page.waitForTimeout(900)
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('expired')) throw new Error('expired coupon not explained')
})

await check('checkout: full flow to confirmation', async () => {
  await page.getByRole('link', { name: /checkout/i }).first().click()
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: /continue to address/i }).first().click()
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: /continue to slot/i }).first().click()
  await page.waitForTimeout(700)
  const slot = page.locator('button[aria-pressed]').filter({ hasText: /left|Selected/ }).first()
  if (await slot.count()) await slot.click()
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: /continue to payment/i }).first().click()
  await page.waitForTimeout(700)
  const upi = page.getByLabel('UPI ID')
  if (await upi.count()) {
    await upi.fill('ananya@okhdfcbank')
    await page.getByRole('button', { name: /confirm upi/i }).first().click()
    await page.waitForTimeout(1400)
  }
  const place = page.getByRole('button', { name: /place order/i }).first()
  if (!(await place.count())) throw new Error('no place-order button after payment')
  await place.click()
  await page.waitForTimeout(3000)
  const url = page.url()
  if (!url.includes('/order/')) throw new Error('did not reach confirmation: ' + url)
  const body = await page.evaluate(() => document.body.innerText)
  if (!/Order placed/i.test(body)) throw new Error('confirmation missing')
  if (!/Placed/i.test(body)) throw new Error('tracker missing')
})

await check('order appears in account and can be reordered', async () => {
  await page.goto(BASE + '/account/orders', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  const body = await page.evaluate(() => document.body.innerText)
  if (!/HT20/.test(body)) throw new Error('order not listed')
  const reorder = page.getByRole('button', { name: /reorder/i }).first()
  if (!(await reorder.count())) throw new Error('no reorder action')
  await reorder.click()
  await page.waitForTimeout(900)
  const count = await page.evaluate(() => {
    const raw = localStorage.getItem('haat-cart')
    return raw ? JSON.parse(raw).state.lines.reduce((n, l) => n + l.qty, 0) : 0
  })
  if (!count) throw new Error('reorder did not refill the basket')
})

await check('address CRUD persists', async () => {
  await page.goto(BASE + '/account/addresses', { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  await page.getByRole('button', { name: /add address/i }).first().click()
  await page.waitForTimeout(500)
  await page.getByLabel('Label').fill('Parents')
  await page.getByLabel('Pincode').fill('560034')
  await page.getByLabel('Address line 1').fill('22, 5th Block')
  await page.getByLabel('Recipient').fill('Rao Senior')
  await page.getByLabel('Phone').fill('9845099999')
  await page.getByRole('button', { name: /save address/i }).click()
  await page.waitForTimeout(1200)
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('Parents')) throw new Error('new address not shown')
})

await check('login with the demo OTP', async () => {
  await page.goto(BASE + '/login', { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  await page.getByLabel('Mobile number').fill('9845012345')
  await page.getByRole('button', { name: /send demo code/i }).click()
  await page.waitForTimeout(400)
  await page.getByLabel(/six-digit code/i).fill('123456')
  await page.getByRole('button', { name: /^verify$/i }).click()
  await page.waitForTimeout(400)
  await page.getByLabel('Your name').fill('Ananya')
  await page.getByRole('button', { name: /create account/i }).click()
  await page.waitForTimeout(900)
  if (!page.url().includes('/account')) throw new Error('did not land on account')
  const body = await page.evaluate(() => document.body.innerText)
  if (!body.includes('Ananya')) throw new Error('signed-in name not shown')
})

await check('unserviceable pincode is explained, not silently accepted', async () => {
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('Deliver to'))
    b?.click()
  })
  await page.waitForTimeout(400)
  await page.getByLabel('Pincode').fill('999999')
  await page.waitForTimeout(900)
  const body = await page.evaluate(() => document.body.innerText)
  if (!/don.t deliver/i.test(body)) throw new Error('no not-serviceable message')
})

await browser.close()
console.log('\n' + (fails.length ? `${fails.length} FAILURES:\n` + fails.join('\n') : 'full flow passed'))
if (fails.length) process.exit(1)
