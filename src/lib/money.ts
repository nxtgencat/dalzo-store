const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** Paise are integers; format at the edge only. */
export const money = (paise: number): string => inr.format(Math.round(paise) / 100)

/** ₹1,299 without the symbol, for places that draw their own. */
export const moneyPlain = (paise: number): string =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(paise) / 100)

export const moneyExact = (paise: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(paise / 100)

export const toPaise = (rupees: number): number => Math.round(rupees * 100)

/** "₹32 / 500 g" style unit rate, or per piece. */
export function unitPrice(pricePaise: number, measure: number, unit: 'g' | 'ml' | 'pc'): string {
  if (unit === 'pc') {
    return `${money(Math.round(pricePaise / measure))} / pc`
  }
  const base = unit === 'g' ? 1000 : 1000
  const rate = Math.round((pricePaise / measure) * base)
  return `${money(rate)} / ${unit === 'g' ? 'kg' : 'L'}`
}

export const percentOff = (mrpPaise: number, pricePaise: number): number =>
  mrpPaise > pricePaise ? Math.round(((mrpPaise - pricePaise) / mrpPaise) * 100) : 0
