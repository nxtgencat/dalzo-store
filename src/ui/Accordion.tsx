import * as Radix from 'radix-ui'
import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

export function Tabs({
  value,
  onValueChange,
  items,
  className,
}: {
  value: string
  onValueChange: (v: string) => void
  items: { value: string; label: string }[]
  className?: string
}) {
  return (
    <Radix.Tabs.Root value={value} onValueChange={onValueChange} className={className}>
      <Radix.Tabs.List className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-paper-2 p-1">
        {items.map((item) => (
          <Radix.Tabs.Trigger
            key={item.value}
            value={item.value}
            className="press shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow] duration-150 data-[state=active]:bg-paper data-[state=active]:text-ink data-[state=active]:shadow-card"
          >
            {item.label}
          </Radix.Tabs.Trigger>
        ))}
      </Radix.Tabs.List>
    </Radix.Tabs.Root>
  )
}

export function Accordion({
  items,
  className,
  defaultOpen,
}: {
  items: { value: string; title: string; content: ReactNode }[]
  className?: string
  defaultOpen?: string
}) {
  return (
    <Radix.Accordion.Root
      type="single"
      collapsible
      defaultValue={defaultOpen}
      className={cn('divide-y divide-line border-y border-line', className)}
    >
      {items.map((item) => (
        <Radix.Accordion.Item key={item.value} value={item.value} className="group">
          <Radix.Accordion.Header>
            <Radix.Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-4 text-left">
              <span className="text-[15px] font-semibold text-ink">{item.title}</span>
              <ChevronDown
                size={18}
                strokeWidth={1.5}
                className="shrink-0 text-ink-3 transition-transform duration-200 ease-haat group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Radix.Accordion.Trigger>
          </Radix.Accordion.Header>
          <Radix.Accordion.Content className="overflow-hidden data-[state=open]:animate-[accIn_200ms_cubic-bezier(0.2,0,0,1)]">
            <div className="max-w-[62ch] pb-4 text-sm leading-relaxed text-ink-2">{item.content}</div>
          </Radix.Accordion.Content>
        </Radix.Accordion.Item>
      ))}
    </Radix.Accordion.Root>
  )
}
