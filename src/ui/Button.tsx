import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/cn'

const button = cva(
  'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap select-none transition-[transform,background-color,color,box-shadow,border-color] duration-150 ease-haat press disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-700',
  {
    variants: {
      variant: {
        primary: 'bg-leaf-700 text-white shadow-[0_1px_2px_rgb(20_32_26/0.18)] hover:bg-leaf-900',
        secondary:
          'bg-paper-2 text-ink hover:bg-paper-3 ring-line',
        outline:
          'bg-transparent text-ink ring-line-strong hover:bg-paper-2',
        ghost: 'bg-transparent text-ink hover:bg-paper-2',
        chilli: 'bg-chilli-600 text-white hover:brightness-95',
        turmeric: 'bg-turmeric-500 text-ink hover:bg-turmeric-200',
        link: 'bg-transparent text-leaf-700 underline decoration-1 underline-offset-4 hover:text-leaf-900 p-0 h-auto',
      },
      size: {
        sm: 'h-10 px-3.5 text-sm rounded-[10px]',
        md: 'h-11 px-5 text-[15px] rounded-ctl',
        lg: 'h-12 px-6 text-base rounded-ctl',
        icon: 'size-11 rounded-full',
        'icon-sm': 'size-9 rounded-full',
      },
      block: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  },
)

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button> & {
    asChild?: boolean
    children?: ReactNode
  }

export function Button({ className, variant, size, block, asChild, type = 'button', ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      {...(!asChild ? { type } : {})}
      className={cn(button({ variant, size, block }), className)}
      {...props}
    />
  )
}
