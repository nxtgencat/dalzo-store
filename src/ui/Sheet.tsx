import * as Radix from 'radix-ui'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  side?: 'bottom' | 'right'
  className?: string
}

/** Bottom sheet on mobile, side drawer on desktop. Radix Dialog keeps focus and Escape correct. */
export function Sheet({ open, onOpenChange, title, description, children, footer, side = 'bottom', className }: SheetProps) {
  return (
    <Radix.Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Radix.Dialog.Portal>
        <Radix.Dialog.Overlay className="fixed inset-0 z-50 bg-leaf-950/45 backdrop-blur-[2px] data-[state=open]:animate-[fadeIn_180ms_ease-out]" />
        <Radix.Dialog.Content
          className={cn(
            'fixed z-50 flex flex-col bg-paper shadow-pop focus:outline-none',
            side === 'bottom'
              ? 'inset-x-0 bottom-0 max-h-[88svh] rounded-t-[24px] data-[state=open]:animate-[sheetIn_240ms_cubic-bezier(0.2,0,0,1)]'
              : 'top-0 right-0 h-full w-full max-w-[420px] data-[state=open]:animate-[drawerIn_240ms_cubic-bezier(0.2,0,0,1)]',
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4 px-5 pt-5">
            <div>
              <Radix.Dialog.Title className="t-h3">{title}</Radix.Dialog.Title>
              {description && (
                <Radix.Dialog.Description className="t-micro mt-0.5 text-ink-3">
                  {description}
                </Radix.Dialog.Description>
              )}
            </div>
            <Radix.Dialog.Close
              className="grid size-10 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press"
              aria-label="Close"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Radix.Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
          {footer && <div className="safe-bottom border-t border-line px-5 py-4">{footer}</div>}
        </Radix.Dialog.Content>
      </Radix.Dialog.Portal>
    </Radix.Dialog.Root>
  )
}
