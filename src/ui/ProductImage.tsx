import type { Shape, Tint } from '@/data/schemas'
import { Placeholder } from './Placeholder'
import { cn } from '@/lib/cn'

type ProductImageProps = {
  src?: string
  alt: string
  tone: Tint
  shape: Shape
  ratio?: 'square' | '4/3' | '3/4' | '16/9' | '2/1'
  className?: string
  compact?: boolean
}

/** Renders the real photo when one exists; the designed placeholder otherwise. */
export function ProductImage({ src, alt, tone, shape, ratio = 'square', className, compact }: ProductImageProps) {
  if (!src) {
    return <Placeholder tone={tone} shape={shape} ratio={ratio} label={alt} className={className} compact={compact} />
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn('img-outline w-full rounded-[12px] object-cover', className)}
    />
  )
}
