import { bundles } from '@/data/db/bundles'
import { recipes } from '@/data/db/recipes'
import { products } from '@/data/db/products'
import { delay, clone } from '@/data/network'
import type { Bundle, ProductRef, Recipe } from '@/data/schemas'

const hydrate = (refs: ProductRef[]) =>
  refs
    .map((ref) => {
      const product = products.find((p) => p.id === ref.productId)
      if (!product) return null
      const variant = product.variants.find((v) => v.id === ref.variantId) ?? product.variants[0]
      return {
        productId: product.id,
        variantId: variant.id,
        qty: ref.qty,
        name: product.name,
        variantLabel: variant.label,
        pricePaise: variant.pricePaise,
        mrpPaise: variant.mrpPaise,
        tint: product.tint,
        shape: product.shape,
        slug: product.slug,
      }
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

export type HydratedRecipe = Omit<Recipe, 'items'> & {
  items: ReturnType<typeof hydrate>
  totalPaise: number
}
export type HydratedBundle = Omit<Bundle, 'items'> & {
  items: ReturnType<typeof hydrate>
  totalPaise: number
  mrpTotalPaise: number
}

export const recipesRepository = {
  async list(): Promise<HydratedRecipe[]> {
    await delay(160)
    return recipes.map((r) => {
      const items = hydrate(r.items)
      return {
        ...clone(r),
        items,
        totalPaise: items.reduce((s, i) => s + i.pricePaise * i.qty, 0),
      }
    })
  },
  async bundles(): Promise<HydratedBundle[]> {
    await delay(160)
    return bundles.map((b) => {
      const items = hydrate(b.items)
      return {
        ...clone(b),
        items,
        totalPaise: items.reduce((s, i) => s + i.pricePaise * i.qty, 0),
        mrpTotalPaise: items.reduce((s, i) => s + i.mrpPaise * i.qty, 0),
      }
    })
  },
}
