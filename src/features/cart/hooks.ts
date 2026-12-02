import { useQueries } from '@tanstack/react-query'
import { useMemo } from 'react'
import { productQuery } from '@/features/catalog/queries'
import { useCart } from '@/state/cart'
import type { Product, Variant } from '@/data/schemas'
import type { PricedLine } from '@/lib/pricing'

export type CartDisplayLine = {
  productId: string
  variantId: string
  qty: number
  name: string
  slug: string
  brandName: string
  variantLabel: string
  pricePaise: number
  mrpPaise: number
  stock: number
  tint: Product['tint']
  shape: Product['shape']
  image?: string
  measure: number
  measureUnit: Variant['measureUnit']
}

export type CartView = {
  lines: CartDisplayLine[]
  priced: PricedLine[]
  loading: boolean
  unavailable: { productId: string; variantId: string }[]
}

/** Joins stored ids against the catalogue so prices can never go stale. */
export function useCartView(): CartView {
  const stored = useCart((s) => s.lines)
  const results = useQueries({
    queries: stored.map((l) => productQuery(l.productId)),
  })

  return useMemo(() => {
    const lines: CartDisplayLine[] = []
    const unavailable: CartView['unavailable'] = []
    const loading = results.some((r) => r.isPending)

    stored.forEach((line, i) => {
      const data = results[i]?.data
      if (!data) {
        if (!results[i]?.isPending) unavailable.push({ productId: line.productId, variantId: line.variantId })
        return
      }
      const variant = data.product.variants.find((v) => v.id === line.variantId)
      if (!variant) {
        unavailable.push({ productId: line.productId, variantId: line.variantId })
        return
      }
      lines.push({
        productId: data.product.id,
        variantId: variant.id,
        qty: line.qty,
        name: data.product.name,
        slug: data.product.slug,
        brandName: data.brandName,
        variantLabel: variant.label,
        pricePaise: variant.pricePaise,
        mrpPaise: variant.mrpPaise,
        stock: variant.stock,
        tint: data.product.tint,
        shape: data.product.shape,
        image: data.product.image,
        measure: variant.measure,
        measureUnit: variant.measureUnit,
      })
    })

    return {
      lines,
      priced: lines.map((l) => ({
        productId: l.productId,
        variantId: l.variantId,
        qty: l.qty,
        pricePaise: l.pricePaise,
        mrpPaise: l.mrpPaise,
      })),
      loading,
      unavailable,
    }
  }, [stored, results])
}
