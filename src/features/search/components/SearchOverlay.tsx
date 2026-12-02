import * as Radix from 'radix-ui'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ArrowUpRight } from 'lucide-react'
import { useUi } from '@/state/ui'
import { suggestQuery, trendingQuery } from '../queries'
import { Highlight } from './Highlight'
import { Placeholder } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'
import type { Shape, Tint } from '@/data/schemas'

type Item = {
  id: string
  kind: 'product' | 'category' | 'term'
  label: string
  href: string
  meta?: string
  tone?: Tint
  shape?: Shape
}

export function SearchOverlay() {
  const open = useUi((s) => s.searchOpen)
  const close = useUi((s) => s.closeSearch)
  const [term, setTerm] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [active, setActive] = useState(0)

  const { data: trending = [] } = useQuery({ ...trendingQuery(), enabled: open })
  const { data } = useQuery({ ...suggestQuery(term.trim()), enabled: open && term.trim().length > 0 })
  const busy = term.trim().length > 0

  const items = useMemo<Item[]>(() => {
    if (!busy || !data) return []
    const out: Item[] = []
    for (const p of data.products) {
      out.push({
        id: `p-${p.id}`,
        kind: 'product',
        label: p.name,
        href: `/p/${p.slug}`,
        meta: p.brandName,
      })
    }
    for (const c of data.categories) {
      out.push({ id: `c-${c.id}`, kind: 'category', label: c.name, href: `/c/${c.slug}`, meta: 'Category' })
    }
    for (const t of data.terms) {
      out.push({ id: `t-${t}`, kind: 'term', label: t, href: `/search?q=${encodeURIComponent(t)}`, meta: 'Shop by need' })
    }
    return out
  }, [data, busy])

  useEffect(() => setActive(0), [term])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 40)
    return () => clearTimeout(t)
  }, [open])

  const go = (href: string) => {
    close()
    setTerm('')
    navigate(href)
  }

  const submit = () => {
    if (items[active]) return go(items[active].href)
    if (term.trim()) go(`/search?q=${encodeURIComponent(term.trim())}`)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(items.length - 1, a + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(0, a - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  return (
    <Radix.Dialog.Root open={open} onOpenChange={(o) => !o && close()}>
      <Radix.Dialog.Portal>
        <Radix.Dialog.Overlay className="fixed inset-0 z-50 bg-leaf-950/40 backdrop-blur-[2px] data-[state=open]:animate-[fadeIn_150ms_ease-out]" />
        <Radix.Dialog.Content
          className="fixed inset-x-0 top-0 z-50 mx-auto max-h-[88svh] w-full max-w-[680px] overflow-hidden rounded-b-[22px] bg-paper shadow-pop data-[state=open]:animate-[accIn_120ms_cubic-bezier(0.2,0,0,1)] sm:top-[10vh] sm:rounded-card"
          aria-describedby={undefined}
        >
          <Radix.Dialog.Title className="sr-only">Search Haat</Radix.Dialog.Title>
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <Search size={19} strokeWidth={1.8} className="text-ink-3" aria-hidden="true" />
            <input
              ref={inputRef}
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search for tomatoes, atta, paneer…"
              className="h-10 w-full bg-transparent text-[16px] text-ink placeholder:text-ink-3 focus:outline-none"
              aria-label="Search products"
              role="combobox"
              aria-expanded={busy}
              aria-controls="search-results"
              aria-activedescendant={items[active]?.id}
              autoComplete="off"
            />
            <kbd className="hidden rounded-[5px] px-1.5 py-0.5 text-[12px] text-ink-3 ring-line sm:block">
              esc
            </kbd>
          </div>

          <div className="max-h-[62svh] overflow-y-auto p-3" id="search-results" role="listbox" aria-label="Search results">
            {!busy && (
              <div className="p-1">
                <p className="px-2 pt-1 pb-2 text-[12px] font-semibold text-ink-3">Trending searches</p>
                <ul className="grid gap-0.5">
                  {trending.map((t) => (
                    <li key={t}>
                      <button
                        type="button"
                        onClick={() => go(`/search?q=${encodeURIComponent(t)}`)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left text-sm hover:bg-paper-2"
                      >
                        <span className="inline-flex items-center gap-2 text-ink">
                          <Search size={14} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                          {t}
                        </span>
                        <ArrowUpRight size={13} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {busy && items.length === 0 && (
              <div className="px-3 py-6 text-center">
                <p className="text-sm font-semibold">No match for “{term}”</p>
                <p className="mt-1 text-[13px] text-ink-2">
                  Try “atta”, “paneer” or “bananas”, or browse a category.
                </p>
              </div>
            )}

            {busy && items.length > 0 && (
              <ul>
                {items.map((item, i) => (
                  <li key={item.id} id={item.id} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(item.href)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left',
                        i === active ? 'bg-paper-2' : '',
                      )}
                    >
                      {item.kind === 'product' ? (
                        <Placeholder tone="veg" shape="round" className="size-9 shrink-0 !rounded-[8px]" compact />
                      ) : (
                        <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-paper-2 text-[12px] font-bold text-ink-2">
                          {item.kind === 'category' ? 'Cat' : 'Need'}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">
                          <Highlight text={item.label} query={term} />
                        </span>
                        {item.meta && <span className="block text-[12px] text-ink-3">{item.meta}</span>}
                      </span>
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => go(`/search?q=${encodeURIComponent(term.trim())}`)}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left text-[13px] font-semibold text-leaf-700 hover:bg-paper-2"
                  >
                    All results for “{term.trim()}”
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </li>
              </ul>
            )}
          </div>
        </Radix.Dialog.Content>
      </Radix.Dialog.Portal>
    </Radix.Dialog.Root>
  )
}
