import { productsRepository } from '@/data/repositories/products'

const TAGS: [string, string[]][] = [
  ['quick dinner', ['onions', 'tomatoes', 'rice', 'paneer']],
  ['healthy snacks', ['roasted-makhana', 'grapes', 'dark-chocolate', 'curd']],
  ['weekly staples', ['atta', 'rice', 'dal', 'oil']],
  ['baby', ['diapers', 'wipes', 'milk']],
  ['organic', ['organic', 'honey', 'turmeric']],
  ['party', ['chips', 'sev', 'popcorn', 'ice cream']],
]

export type Suggestion = {
  type: 'product' | 'category' | 'term'
  label: string
  href: string
  meta?: string
}

export const searchRepository = {
  async suggest(q: string): Promise<{
    products: { id: string; name: string; slug: string; brandName: string; pricePaise: number }[]
    categories: { id: string; name: string; slug: string }[]
    terms: string[]
  }> {
    const query = q.trim().toLowerCase()
    if (!query) return { products: [], categories: [], terms: [] }
    const result = await productsRepository.listProducts({ q: query, limit: 5, sort: 'rating' })
    const categories = await productsRepository.categories()
    return {
      products: result.items.slice(0, 5).map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        brandName: p.brandName,
        pricePaise: p.fromPaise,
      })),
      categories: categories
        .filter((c) => c.name.toLowerCase().includes(query))
        .slice(0, 3)
        .map((c) => ({ id: c.id, name: c.name, slug: c.slug })),
      terms: TAGS.filter(([label]) => label.includes(query) || query.includes(label.split(' ')[0]))
        .slice(0, 3)
        .map(([label]) => label),
    }
  },

  async trending(): Promise<string[]> {
    return ['paneer', 'alphonso mangoes', 'sourdough', 'farm eggs', 'cold brew', 'atta']
  },

  async needs(): Promise<{ label: string; count: number; href: string; tint: string }[]> {
    const counts = await Promise.all(
      TAGS.map(async ([label, needles]) => {
        const sets = await Promise.all(
          needles.map((n) => productsRepository.listProducts({ q: n, limit: 100 })),
        )
        const ids = new Set(sets.flatMap((s) => s.items.map((i) => i.id)))
        return { label, count: ids.size, href: `/search?q=${encodeURIComponent(label)}` }
      }),
    )
    const tints = ['veg', 'organic', 'pantry', 'baby', 'organic', 'spice']
    return counts.map((c, i) => ({ ...c, tint: tints[i] }))
  },
}
