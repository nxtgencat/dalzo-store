import { Link } from 'react-router'
import type { ProductCard as ProductCardType } from '@/data/repositories/products'
import { Placeholder } from '@/ui/Placeholder'
import { Price } from '@/ui/Price'
import { Rating } from '@/ui/Rating'
import { Sticker } from '@/ui/Sticker'
import { QuickAdd } from './QuickAdd'
import { unitPrice } from '@/lib/money'
import { percentOff } from '@/lib/money'
import { cn } from '@/lib/cn'
import { useWishlist } from '@/state/wishlist'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'

type Props = {
  product: ProductCardType
  className?: string
  compact?: boolean
}

export function ProductCard({ product, className }: Props) {
  const off = percentOff(product.fromMrpPaise, product.fromPaise)
  const variant = product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0]
  const toggle = useWishlist((s) => s.toggle)
  const wishlisted = useWishlist((s) => s.ids.includes(product.id))
  const [pulse, setPulse] = useState(0)

  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-card bg-paper p-2.5 shadow-card transition-[box-shadow,transform] duration-200 ease-haat hover:-translate-y-0.5 hover:shadow-card-hover',
        className,
      )}
    >
      <div className="relative">
        <Link to={`/p/${product.slug}`} className="block overflow-hidden rounded-[12px]" aria-label={product.name}>
          <div className="img-outline overflow-hidden rounded-[12px]">
            <Placeholder tone={product.tint} shape={product.shape} className="!rounded-[12px] transition-transform duration-300 ease-haat group-hover:scale-[1.03]" compact />
          </div>
        </Link>
        {off >= 5 && (
          <Sticker tone="chilli" className="absolute top-1.5 left-1.5 !text-[12px]">
            {off}% off
          </Sticker>
        )}
        {product.tags.includes('organic') && (
          <span className="absolute top-1.5 right-1.5 rounded-[5px] bg-leaf-700 px-1.5 py-0.5 text-[12px] font-bold text-white">
            Organic
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            const added = toggle(product.id)
            setPulse((p) => p + 1)
            void added
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className="absolute right-1.5 bottom-1.5 grid size-9 place-items-center rounded-full bg-paper/90 text-ink shadow-card backdrop-blur-[2px] transition-colors duration-150 hover:bg-paper"
        >
          <motion.span
            key={pulse}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2, bounce: 0 }}
            className="grid place-items-center"
          >
            <Heart size={15} strokeWidth={1.8} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-chilli-600' : 'text-ink-2'} aria-hidden="true" />
          </motion.span>
        </button>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-2.5">
        <p className="text-[12px] font-semibold text-ink-3">{product.brandName}</p>
        <h3 className="mt-0.5 line-clamp-2 min-h-[2.5em] text-[14px] leading-snug font-semibold text-ink">
          <Link to={`/p/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-[12px] text-ink-3">{variant.label}</span>
          <Rating value={product.rating.value} count={product.rating.count} />
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Price
            pricePaise={product.fromPaise}
            mrpPaise={product.fromMrpPaise}
            unit={product.variantCount > 1 ? `${unitPrice(variant.pricePaise, variant.measure, variant.measureUnit)}` : undefined}
            size="sm"
          />
          <QuickAdd product={product} />
        </div>
      </div>
    </article>
  )
}
