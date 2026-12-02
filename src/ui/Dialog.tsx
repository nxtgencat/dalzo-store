import * as DialogPrimitive from 'radix-ui'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

type DialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export function Dialog({ open, onOpenChange, title, description, children, footer, className }: DialogProps) {
  return (
    <DialogPrimitive.Dialog.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Dialog.Portal>
        <DialogPrimitive.Dialog.Overlay className="fixed inset-0 z-50 bg-leaf-950/45 backdrop-blur-[2px] data-[state=open]:animate-[fadeIn_180ms_ease-out]" />
        <DialogPrimitive.Dialog.Content
          className={cn(
            'fixed top-1/2 left-1/2 z-50 w-[calc(100vw-32px)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-card bg-paper p-6 shadow-pop',
            'data-[state=open]:animate-[dialogIn_200ms_cubic-bezier(0.2,0,0,1)]',
            className,
          )}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <DialogPrimitive.Dialog.Title className="t-h3">{title}</DialogPrimitive.Dialog.Title>
              {description && (
                <DialogPrimitive.Dialog.Description className="t-small mt-1 text-ink-2">
                  {description}
                </DialogPrimitive.Dialog.Description>
              )}
            </div>
            <DialogPrimitive.Dialog.Close
              className="grid size-10 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press"
              aria-label="Close"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </DialogPrimitive.Dialog.Close>
          </div>
          {children}
          {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
        </DialogPrimitive.Dialog.Content>
      </DialogPrimitive.Dialog.Portal>
    </DialogPrimitive.Dialog.Root>
  )
}
