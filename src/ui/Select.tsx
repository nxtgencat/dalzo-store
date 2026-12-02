import * as Radix from 'radix-ui'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

type SelectProps = {
  value: string
  onValueChange: (v: string) => void
  options: { value: string; label: string }[]
  label: string
  className?: string
}

export function Select({ value, onValueChange, options, label, className }: SelectProps) {
  return (
    <Radix.Select.Root value={value} onValueChange={onValueChange}>
      <Radix.Select.Trigger
        aria-label={label}
        className={cn(
          'inline-flex h-11 items-center justify-between gap-2 rounded-ctl bg-white px-3.5 text-sm font-semibold text-ink ring-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-700',
          className,
        )}
      >
        <Radix.Select.Value />
        <ChevronDown size={15} strokeWidth={1.8} className="text-ink-3" aria-hidden="true" />
      </Radix.Select.Trigger>
      <Radix.Select.Portal>
        <Radix.Select.Content
          position="popper"
          sideOffset={6}
          className="z-50 max-h-72 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-inner bg-white p-1 shadow-pop"
        >
          <Radix.Select.Viewport>
            {options.map((o) => (
              <Radix.Select.Item
                key={o.value}
                value={o.value}
                className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink outline-none data-[highlighted]:bg-paper-2"
              >
                <Radix.Select.ItemText>{o.label}</Radix.Select.ItemText>
                <Radix.Select.ItemIndicator>
                  <Check size={15} strokeWidth={2} aria-hidden="true" />
                </Radix.Select.ItemIndicator>
              </Radix.Select.Item>
            ))}
          </Radix.Select.Viewport>
        </Radix.Select.Content>
      </Radix.Select.Portal>
    </Radix.Select.Root>
  )
}
