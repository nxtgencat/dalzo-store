import { brandById } from '@/data/db/brands'
import { categoryById, categories } from '@/data/db/categories'
import { products } from '@/data/db/products'
import { delay, clone } from '@/data/network'
import { productSchema } from '@/data/schemas'
import type { Category, Product, SortKey } from '@/data/schemas'

export type ProductFilters = {
  category?: string
  q?: string
  brands?: string[]
  diet?: string[]
  minPaise?: number
  maxPaise?: number
  minRating?: number
  minDiscount?: number
  inStock?: boolean
}

export type ListProductsArgs = {
  category?: string
  q?: string
  filters?: ProductFilters
  sort?: SortKey
  cursor?: number
  limit?: number
}

export type ProductCard = {
  id: string
  slug: string
  name: string
  brandName: string
  categoryId: string
  categoryName: string
  tint: Product['tint']
  shape: Product['shape']
  image?: string
  tags: string[]
  rating: Product['rating']
  variantCount: number
  fromPaise: number
  fromMrpPaise: number
  inStock: boolean
  defaultVariantId: string
  variants: Product['variants']
}

export type ListProductsResult = {
  items: ProductCard[]
  total: number
  nextCursor?: number
  facetBrands: { id: string; name: string; count: number }[]
  priceBounds: { minPaise: number; maxPaise: number }
}

export type ProductDetail = {
  product: Product
  category: Category
  brandName: string
  related: ProductCard[]
  similar: ProductCard[]
  frequentlyBought: ProductCard[]
}

const bestVariant = (p: Product) =>
  [...p.variants].sort((a, b) => a.pricePaise - b.pricePaise)[0]

export function toCard(p: Product): ProductCard {
  const v = bestVariant(p)
  const category = categoryById(p.categoryId)
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brandName: brandById(p.brandId)?.name ?? '',
    categoryId: p.categoryId,
    categoryName: category?.name ?? '',
    tint: p.tint,
    shape: p.shape,
    image: p.image,
    tags: p.tags,
    rating: p.rating,
    variantCount: p.variants.length,
    fromPaise: v.pricePaise,
    fromMrpPaise: v.mrpPaise,
    inStock: p.variants.some((x) => x.stock > 0),
    defaultVariantId: (p.variants.find((x) => x.stock > 0) ?? v).id,
    variants: p.variants,
  }
}

const discountPct = (p: Product) => {
  const v = bestVariant(p)
  return v.mrpPaise > v.pricePaise ? (v.mrpPaise - v.pricePaise) / v.mrpPaise : 0
}

export const productsRepository = {
  async listProducts(args: ListProductsArgs = {}): Promise<ListProductsResult> {
    await delay()
    const {
      category,
      q,
      filters = {},
      sort = 'relevance',
      cursor = 0,
      limit = 12,
    } = args

    const base = products.filter((p) => {
      if (category && p.categoryId !== category) return false
      if (q) {
        const needle = q.toLowerCase()
        const hay = `${p.name} ${p.description} ${p.tags.join(' ')} ${brandById(p.brandId)?.name ?? ''}`.toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })

    let filtered = base
    if (filters.brands?.length) filtered = filtered.filter((p) => filters.brands!.includes(p.brandId))
    if (filters.diet?.length)
      filtered = filtered.filter((p) => filters.diet!.every((d) => p.tags.includes(d)))
    if (filters.minRating) filtered = filtered.filter((p) => p.rating.value >= filters.minRating!)
    if (filters.minDiscount)
      filtered = filtered.filter((p) => discountPct(p) * 100 >= filters.minDiscount!)
    if (filters.inStock) filtered = filtered.filter((p) => p.variants.some((v) => v.stock > 0))
    if (filters.minPaise !== undefined || filters.maxPaise !== undefined) {
      filtered = filtered.filter((p) => {
        const v = bestVariant(p)
        if (filters.minPaise !== undefined && v.pricePaise < filters.minPaise) return false
        if (filters.maxPaise !== undefined && v.pricePaise > filters.maxPaise) return false
        return true
      })
    }

    const sorted = [...filtered]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => bestVariant(a).pricePaise - bestVariant(b).pricePaise)
        break
      case 'price-desc':
        sorted.sort((a, b) => bestVariant(b).pricePaise - bestVariant(a).pricePaise)
        break
      case 'discount':
        sorted.sort((a, b) => discountPct(b) - discountPct(a))
        break
      case 'rating':
        sorted.sort((a, b) => b.rating.value - a.rating.value)
        break
      default:
        sorted.sort((a, b) => b.rating.count - a.rating.count)
    }

    const page = sorted.slice(cursor, cursor + limit)
    const brandCounts = new Map<string, number>()
    for (const p of base) brandCounts.set(p.brandId, (brandCounts.get(p.brandId) ?? 0) + 1)
    const facetBrands = [...brandCounts.entries()]
      .map(([id, count]) => ({ id, name: brandById(id)?.name ?? id, count }))
      .sort((a, b) => a.name.localeCompare(b.name))

    const prices = base.flatMap((p) => p.variants.map((v) => v.pricePaise))

    return {
      items: page.map(toCard),
      total: sorted.length,
      nextCursor: cursor + limit < sorted.length ? cursor + limit : undefined,
      facetBrands,
      priceBounds: {
        minPaise: prices.length ? Math.min(...prices) : 0,
        maxPaise: prices.length ? Math.max(...prices) : 100000,
      },
    }
  },

  async getProduct(slug: string): Promise<ProductDetail | null> {
    await delay()
    const product = products.find((p) => p.slug === slug)
    if (!product) return null
    const category = categoryById(product.categoryId)
    if (!category) return null
    const inCategory = products.filter(
      (p) => p.categoryId === product.categoryId && p.id !== product.id,
    )
    const similar = inCategory.slice(0, 8).map(toCard)

    const fbtPairs: Record<string, string[]> = {
      tomatoes: ['onions', 'coriander', 'green-chillies'],
      onions: ['tomatoes', 'potatoes', 'green-chillies'],
      spinach: ['fresh-paneer', 'tomatoes', 'ginger'],
      'aashirvaad-atta': ['fortune-sunflower-oil', 'sugar', 'toor-dal'],
      'tata-tea-gold': ['amul-taaza-milk', 'marie-biscuits', 'sugar'],
      'amul-taaza-milk': ['tata-tea-gold', 'bakery-muffins', 'farm-eggs'],
      'chicken-curry-cut': ['onions', 'tomatoes', 'ginger'],
      'sourdough-loaf': ['amul-butter', 'farm-eggs', 'filter-coffee'],
    }
    const ids = fbtPairs[product.slug] ?? similar.slice(0, 3).map((p) => p.id)
    const frequentlyBought = ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .map(toCard)

    return {
      product: productSchema.parse(clone(product)),
      category,
      brandName: brandById(product.brandId)?.name ?? '',
      related: inCategory.slice(0, 4).map(toCard),
      similar,
      frequentlyBought,
    }
  },

  async getProductsByIds(ids: string[]): Promise<ProductCard[]> {
    await delay(80)
    return ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .map(toCard)
  },

  /** Minimal labels for saved lists, wishlists and order rows. */
  async labelsByIds(ids: string[]): Promise<Record<string, { name: string; tint: string; shape: string }>> {
    await delay(80)
    const out: Record<string, { name: string; tint: string; shape: string }> = {}
    for (const id of ids) {
      const p = products.find((x) => x.id === id)
      if (p) out[id] = { name: p.name, tint: p.tint, shape: p.shape }
    }
    return out
  },

  async bestsellers(limit = 8): Promise<ProductCard[]> {
    await delay(160)
    return [...products]
      .sort((a, b) => b.rating.value * b.rating.count - a.rating.value * a.rating.count)
      .slice(0, limit)
      .map(toCard)
  },

  async freshByCategory(categoryId: string, limit = 6): Promise<ProductCard[]> {
    await delay(160)
    return products
      .filter((p) => p.categoryId === categoryId)
      .slice(0, limit)
      .map(toCard)
  },

  async deals(limit = 8): Promise<ProductCard[]> {
    await delay(160)
    return [...products]
      .filter((p) => discountPct(p) > 0.15)
      .sort((a, b) => discountPct(b) - discountPct(a))
      .slice(0, limit)
      .map(toCard)
  },

  async categories(): Promise<Category[]> {
    await delay(120)
    return clone(categories)
  },
}
