import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ChevronLeft, ChevronRight, Check, MapPin, Heart, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { productQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { ProductImage } from '@/ui/ProductImage'
import { Price } from '@/ui/Price'
import { Rating } from '@/ui/Rating'
import { Badge } from '@/ui/Badge'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { Accordion } from '@/ui/Accordion'
import { EmptyState } from '@/ui/EmptyState'
import { Skeleton } from '@/ui/Skeleton'
import { Breadcrumb } from '@/features/catalog/components/PageHead'
import { DemoMark } from '@/ui/DemoMark'
import { unitPrice, money } from '@/lib/money'
import { percentOff } from '@/lib/money'
import { useCart } from '@/state/cart'
import { useWishlist } from '@/state/wishlist'
import { categoriesQuery } from '@/features/catalog/queries'
import { pincodesRepository } from '@/data/repositories/pincodes'
import { brand } from '@/data/brand'
import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/motion/useReducedMotion'
import type { ProductDetail } from '@/data/repositories/products'
import type { Product } from '@/data/schemas'
import { motion } from 'motion/react'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { data, isPending } = useQuery(productQuery(slug))
  const { data: categories = [] } = useQuery(categoriesQuery())

  if (isPending) return <ProductSkeleton />

  if (!data) {
    return (
      <div className="container-haat py-14">
        <EmptyState
          title="This product isn’t on the shelf"
          body="It may have sold out for the season, or the link is old."
          action={
            <Button asChild>
              <Link to="/categories">Browse categories</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const { product, brandName, similar, frequentlyBought } = data
  const category = categories.find((c) => c.id === product.categoryId)
  const defaultVariantId =
    (product.variants.find((v) => v.stock > 0) ?? product.variants[0]).id
  const fbtTotal = frequentlyBought.reduce((s, p) => s + p.fromPaise, 0)

  return (
    <div className="container-haat py-5 md:py-8">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: category?.name ?? 'Shop', to: category ? `/c/${category.slug}` : '/categories' },
          { label: product.name },
        ]}
      />
      <div className="grid gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
        <Gallery product={product} />
        <div>
          <p className="text-[12px] font-semibold text-ink-3">{brandName}</p>
          <h1 className="t-h1 mt-1">{product.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Rating value={product.rating.value} count={product.rating.count} labelled />
            <span className="text-[12px] text-ink-3">·</span>
            <span className="text-[12px] text-ink-3">{product.highlights[0]}</span>
          </div>

          <VariantPicker product={product} defaultVariantId={defaultVariantId} />

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {product.tags.map((t) => (
              <Badge key={t} tone={t === 'organic' ? 'leaf' : t === 'vegan' ? 'turmeric' : 'outline'}>
                {t[0].toUpperCase() + t.slice(1)}
              </Badge>
            ))}
            <Badge tone="outline">MRP incl. GST</Badge>
          </div>

          <Highlights items={product.highlights} />

          <ProductAccordions product={product} />

          <PincodeCheck />

          <div className="mt-6 hidden lg:block">
            <FrequentlyBought items={frequentlyBought} total={fbtTotal} />
          </div>
        </div>
      </div>

      <div className="mt-10 lg:hidden">
        <FrequentlyBought items={frequentlyBought} total={fbtTotal} />
      </div>

      <Reviews product={product} />

      <section className="mt-12" aria-labelledby="similar-heading">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 id="similar-heading" className="t-h2">
            Similar in {category?.name.toLowerCase()}
          </h2>
          <Link to={`/c/${category?.slug}`} className="text-[13px] font-semibold text-leaf-700 hover:text-leaf-900">
            All {category?.name.toLowerCase()}
          </Link>
        </div>
        <div className="rail -mx-4 px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {similar.slice(0, 8).map((p) => (
            <div key={p.id} className="w-[46%] shrink-0 md:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      <StickyBuy product={product} />
    </div>
  )
}

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  const tint = product.tint
  const shapes = [product.shape, 'round', 'leafy', 'packet'] as const
  return (
    <div>
      <div className="relative overflow-hidden rounded-card bg-paper-2">
        <div
          className="flex transition-transform duration-300 ease-haat"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {shapes.map((s, i) => (
            <div key={i} className="w-full shrink-0 p-3 md:p-5">
              <ProductImage
                src={i === 0 ? product.image : undefined}
                alt={`${product.name}, view ${i + 1}`}
                tone={tint}
                shape={s}
                ratio="square"
                className="w-full"
                compact
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="absolute top-1/2 left-2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-card press disabled:opacity-0 md:grid"
          aria-label="Previous image"
        >
          <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(shapes.length - 1, i + 1))}
          disabled={index === shapes.length - 1}
          className="absolute top-1/2 right-2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-card press disabled:opacity-0 md:grid"
          aria-label="Next image"
        >
          <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {shapes.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={cn('size-12 overflow-hidden rounded-[8px] press', index === i ? 'ring-2 ring-leaf-700' : 'opacity-60')}
              aria-label={`Show view ${i + 1}`}
              aria-current={index === i}
            >
              <ProductImage src={undefined} alt="" tone={tint} shape={s} className="size-full" compact />
            </button>
          ))}
        </div>
        <p className="text-[12px] text-ink-3">Placeholder views · photos to come</p>
      </div>
    </div>
  )
}

function VariantPicker({ product, defaultVariantId }: { product: Product; defaultVariantId: string }) {
  const [variantId, setVariantId] = useState(defaultVariantId)
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  const add = useCart((s) => s.add)
  const lines = useCart((s) => s.lines)
  const line = lines.find((l) => l.variantId === variant.id)
  const qty = line?.qty ?? 0
  const setQtyFn = useCart((s) => s.setQty)
  const off = percentOff(variant.mrpPaise, variant.pricePaise)
  const reduced = useReducedMotion()

  const addToBasket = () => {
    add(product.id, variant.id, 1)
    toast(`${product.name} · ${variant.label} added`, {
      description: money(variant.pricePaise),
      action: { label: 'Undo', onClick: () => setQtyFn(variant.id, 0) },
    })
    announceAdded(product.name)
  }

  return (
    <>
      <div className="mt-5">
        <div className="flex flex-wrap items-end gap-2">
          <Price pricePaise={variant.pricePaise} mrpPaise={variant.mrpPaise} size="lg" />
          {off > 0 && <Badge tone="chilli">{off}% off</Badge>}
        </div>
        <p className="mt-0.5 text-[12px] text-ink-3">
          {unitPrice(variant.pricePaise, variant.measure, variant.measureUnit)} · {variant.label}
          {off > 0 && <> · Save {money(variant.mrpPaise - variant.pricePaise)}</>}
        </p>
      </div>

      <fieldset className="mt-4">
        <legend className="text-[12px] font-semibold text-ink-3">Choose a size</legend>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {product.variants.map((v) => {
            const active = v.id === variant.id
            const disabled = v.stock <= 0
            return (
              <button
                key={v.id}
                type="button"
                disabled={disabled}
                onClick={() => setVariantId(v.id)}
                aria-pressed={active}
                className={cn(
                  'press relative flex min-h-11 flex-col items-start justify-center rounded-ctl px-3 text-left transition-[background-color,box-shadow] duration-150',
                  active
                    ? 'bg-ink text-paper'
                    : 'bg-paper text-ink ring-line hover:bg-paper-2',
                  disabled && 'cursor-not-allowed opacity-40',
                )}
              >
                <span className="text-[12px] font-semibold">{v.label}</span>
                <span className={cn('tnum text-[12px]', active ? 'text-paper/70' : 'text-ink-3')}>{money(v.pricePaise)}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <p className="mt-2 text-[12px] text-ink-2">
        {variant.stock <= 0 ? (
          <span className="font-semibold text-chilli-600">Out of stock</span>
        ) : variant.stock < 12 ? (
          <span className="font-semibold text-ink">Only {variant.stock} left today</span>
        ) : (
          <span className="text-ink-3">In stock, packed this morning</span>
        )}
      </p>

      <div className="mt-4 flex items-center gap-2">
        {qty > 0 ? (
          <div className="flex items-center gap-3">
            <QuantityStepper value={qty} onChange={(n) => setQtyFn(variant.id, n)} label={`Quantity for ${product.name}`} />
            <span className="tnum text-[13px] text-ink-3">
              {qty} × {variant.label}
            </span>
          </div>
        ) : (
          <Button size="lg" onClick={addToBasket} disabled={variant.stock <= 0} className="min-w-[180px] gap-2">
            <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
            {variant.stock <= 0 ? 'Out of stock' : 'Add to basket'}
          </Button>
        )}
        <WishlistButton productId={product.id} name={product.name} />
      </div>
      <p className="mt-2 text-[12px] text-ink-3">
        <motion.span
          key={qty}
          initial={reduced ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          className="tnum"
        >
          {qty > 0 ? `${money(variant.pricePaise * qty)} for ${qty}` : `${money(variant.pricePaise)} each`}
        </motion.span>
      </p>
    </>
  )
}

function WishlistButton({ productId, name }: { productId: string; name: string }) {
  const toggle = useWishlist((s) => s.toggle)
  const active = useWishlist((s) => s.ids.includes(productId))
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => {
        const added = toggle(productId)
        toast(added ? `${name} saved` : `${name} removed from wishlist`)
      }}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      aria-pressed={active}
      className="size-12 shrink-0"
    >
      <Heart size={18} strokeWidth={1.8} fill={active ? 'currentColor' : 'none'} className={active ? 'text-chilli-600' : ''} aria-hidden="true" />
    </Button>
  )
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-1.5">
      {items.map((h) => (
        <li key={h} className="flex items-start gap-2 text-[13px] text-ink-2">
          <Check size={13} strokeWidth={2.4} className="mt-0.5 shrink-0 text-leaf-700" aria-hidden="true" />
          {h}
        </li>
      ))}
    </ul>
  )
}

function ProductAccordions({ product }: { product: Product }) {
  const nutrition = product.nutrition
  return (
    <div className="mt-5">
      <Accordion
        defaultOpen="description"
        items={[
          { value: 'description', title: 'Description', content: <p>{product.description}</p> },
          ...(nutrition
            ? [
                {
                  value: 'nutrition',
                  title: 'Nutrition',
                  content: (
                    <table className="w-full text-[12px]">
                      <caption className="sr-only">Nutrition per 100 g/ml</caption>
                      <tbody>
                        {nutrition.map((n) => (
                          <tr key={n.label} className="border-b border-line last:border-0">
                            <th scope="row" className="py-1.5 text-left font-medium text-ink-2">
                              {n.label}
                            </th>
                            <td className="tnum py-1.5 text-right">{n.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ),
                },
              ]
            : []),
          { value: 'storage', title: 'Storage and shelf life', content: <p>{product.storage} Shelf life: {product.shelfLife}.</p> },
          { value: 'origin', title: 'Origin', content: <p>{product.origin}.</p> },
        ]}
      />
    </div>
  )
}

function PincodeCheck() {
  const [value, setValue] = useState('')
  const [state, setState] = useState<'idle' | 'ok' | 'error' | 'busy'>('idle')
  const [area, setArea] = useState('')
  const check = async () => {
    if (value.length !== 6) {
      setState('error')
      return
    }
    setState('busy')
    const r = await pincodesRepository.check(value)
    if (r.serviceable) {
      setState('ok')
      setArea(r.area ?? '')
    } else setState('error')
  }
  return (
    <div className="mt-5 rounded-inner bg-paper-2/70 p-3.5">
      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
        <MapPin size={14} strokeWidth={1.8} className="text-leaf-700" aria-hidden="true" />
        Delivery to your pincode
      </p>
      <div className="mt-2 flex gap-2">
        <Input
          inputMode="numeric"
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, '').slice(0, 6))
            setState('idle')
          }}
          placeholder={brand.pincodeExample}
          aria-label="Delivery pincode"
          aria-describedby="pincode-result"
          invalid={state === 'error'}
          className="h-10 bg-paper text-[14px]"
        />
        <Button variant="secondary" size="sm" onClick={check} disabled={state === 'busy'}>
          {state === 'busy' ? 'Checking…' : 'Check'}
        </Button>
      </div>
      <p id="pincode-result" className="mt-1.5 text-[12px] text-ink-2" role="status">
        {state === 'ok' && `Yes, we deliver to ${area}. Same-day slots open.`}
        {state === 'error' && 'Not serviceable yet. Try 560038, 560034 or 560041.'}
        {state === 'idle' && 'Enter a 6-digit pincode to see slots.'}
      </p>
    </div>
  )
}

function FrequentlyBought({ items, total }: { items: ProductDetail['frequentlyBought']; total: number }) {
  const add = useCart((s) => s.add)
  if (!items.length) return null
  return (
    <section className="rounded-card bg-paper-2/60 p-4" aria-labelledby="fbt-heading">
      <h2 id="fbt-heading" className="text-[13px] font-bold text-ink">
        Usually bought together
      </h2>
      <ul className="mt-2.5 space-y-2">
        {items.map((p) => (
          <li key={p.id} className="flex items-center gap-2.5">
            <ProductImage src={p.image} alt={p.name} tone={p.tint} shape={p.shape} className="size-9" compact />
            <div className="min-w-0 flex-1">
              <Link to={`/p/${p.slug}`} className="block truncate text-[12px] font-semibold text-ink hover:underline">
                {p.name}
              </Link>
              <span className="tnum text-[12px] text-ink-3">{money(p.fromPaise)}</span>
            </div>
            <Plus size={13} strokeWidth={1.8} className="text-ink-3" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-baseline justify-between border-t border-dashed border-ink/20 pt-2.5">
        <span className="text-[12px] text-ink-3">Bundle total</span>
        <span className="tnum text-[13px] font-bold">{money(total)}</span>
      </div>
      <Button
        block
        size="sm"
        className="mt-2"
        onClick={() => {
          items.forEach((p) => add(p.id, p.defaultVariantId, 1))
          toast('Bundle added to basket')
        }}
      >
        Add all {items.length}
      </Button>
    </section>
  )
}

function Reviews({ product }: { product: Product }) {
  const counts = [62, 24, 9, 3, 2]
  return (
    <section className="mt-10 border-t border-line pt-6" aria-labelledby="reviews-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="reviews-heading" className="t-h2">
          Reviews
        </h2>
        <DemoMark />
      </div>
      <div className="mt-4 grid gap-5 md:grid-cols-[220px_1fr] md:gap-10">
        <div>
          <div className="flex items-end gap-2">
            <span className="tnum font-display text-4xl font-extrabold">{product.rating.value.toFixed(1)}</span>
            <span className="pb-1 text-[12px] text-ink-3">out of 5</span>
          </div>
          <Rating value={product.rating.value} count={product.rating.count} />
          <ul className="mt-3 space-y-1">
            {counts.map((n, i) => (
              <li key={i} className="flex items-center gap-2 text-[12px]">
                <span className="tnum w-8 text-ink-3">{5 - i}★</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                  <span className="block h-full rounded-full bg-turmeric-500" style={{ width: `${n}%` }} />
                </span>
                <span className="tnum w-8 text-right text-ink-3">{n}%</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="space-y-4">
          {[
            ['Rekha M.', 5, 'Arrived in the slot, no bruising. The per-kilo price matched the tag.'],
            ['Sanjay P.', 4, 'Good quality this time. Last week the pack was lighter than usual.'],
            ['Meera K.', 4, 'Bought for the week. Lasted five days in the fridge.'],
          ].map(([name, stars, body]) => (
            <li key={name as string} className="border-b border-line pb-3 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-semibold">{name}</span>
                <span className="text-[12px] text-turmeric-500" aria-label={`${stars} out of 5`}>
                  {'★'.repeat(Number(stars))}
                </span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-[12px] text-ink-3">
        Demo reviews written for the prototype. Real customer reviews go here after launch.
      </p>
    </section>
  )
}

function StickyBuy({ product }: { product: Product }) {
  const defaultVariant = product.variants.find((v) => v.stock > 0) ?? product.variants[0]
  const lines = useCart((s) => s.lines)
  const qty = lines.find((l) => l.variantId === defaultVariant.id)?.qty ?? 0
  return (
    <div className="fixed inset-x-0 bottom-14 z-30 border-t border-line bg-paper/97 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold text-ink">{product.name}</p>
          <p className="tnum text-[13px] font-bold">{money(defaultVariant.pricePaise)}</p>
        </div>
        {qty > 0 ? (
          <span className="tnum rounded-full bg-leaf-100 px-3 py-1.5 text-[12px] font-semibold text-leaf-700">{qty} in basket</span>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              useCart.getState().add(product.id, defaultVariant.id, 1)
              toast(`${product.name} added`)
            }}
            disabled={defaultVariant.stock <= 0}
          >
            Add to basket
          </Button>
        )}
      </div>
    </div>
  )
}

function ProductSkeleton() {
  return (
    <div className="container-haat py-8">
      <Skeleton className="h-4 w-40" rounded="rounded-full" />
      <div className="mt-5 grid gap-8 lg:grid-cols-2">
        <Skeleton className="aspect-square w-full" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-24" rounded="rounded-full" />
          <Skeleton className="h-10 w-3/4" rounded="rounded-full" />
          <Skeleton className="h-6 w-1/2" rounded="rounded-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  )
}

function announceAdded(name: string) {
  import('@/lib/a11y').then(({ announce }) => announce(`${name} added to basket`))
}

