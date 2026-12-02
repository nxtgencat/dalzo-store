import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router'
import { useState } from 'react'
import { ListChecks, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { savedListsQuery, homeKeys } from '@/features/home/queries'
import { usersRepository } from '@/data/repositories/users'
import { useCart } from '@/state/cart'
import { Button } from '@/ui/Button'
import { EmptyState } from '@/ui/EmptyState'
import { Skeleton } from '@/ui/Skeleton'
import { announce } from '@/lib/a11y'
import { labelsByIdsQuery } from '@/features/catalog/extra-queries'
import type { SavedList } from '@/data/schemas'

export default function AccountLists() {
  const { data, isPending } = useQuery(savedListsQuery())
  const add = useCart((s) => s.add)
  const lines = useCart((s) => s.lines)
  const queryClient = useQueryClient()
  const [busy, setBusy] = useState<string | null>(null)

  const currentItems = lines.map((l) => ({ productId: l.productId, variantId: l.variantId, qty: l.qty }))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <h1 className="t-h2">Saved lists</h1>
        <Button
          size="sm"
          variant="outline"
          disabled={!currentItems.length}
          onClick={async () => {
            const title = `Basket from ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
            await usersRepository.addSavedList(title, currentItems)
            await queryClient.invalidateQueries({ queryKey: homeKeys.savedLists })
            toast('Basket saved as a list')
          }}
        >
          <Plus size={13} strokeWidth={2.4} aria-hidden="true" />
          Save current basket
        </Button>
      </div>

      <div className="mt-4 space-y-3">
        {isPending ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-36 w-full" />)
        ) : data?.length ? (
          data.map((list) => (
            <SavedListCard
              key={list.id}
              list={list}
              busy={busy === list.id}
              onAdd={() => {
                setBusy(list.id)
                const byVariant = new Map(lines.map((l) => [l.variantId, l]))
                let added = 0
                list.items.forEach((item) => {
                  const existing = byVariant.get(item.variantId)
                  add(item.productId, item.variantId, item.qty + (existing?.qty ?? 0))
                  added += 1
                })
                announce(`${list.title} added to basket`)
                toast(`${list.title} added`, { description: `${added} lines in your basket.` })
                setTimeout(() => setBusy(null), 500)
              }}
              onDelete={async () => {
                await usersRepository.removeSavedList(list.id)
                await queryClient.invalidateQueries({ queryKey: homeKeys.savedLists })
                toast('List deleted')
              }}
            />
          ))
        ) : (
          <EmptyState
            title="No saved lists"
            body="Build a basket you buy often and save it for next week."
            action={
              <Button asChild>
                <Link to="/">Start shopping</Link>
              </Button>
            }
            compact
          />
        )}
      </div>
    </div>
  )
}

function SavedListCard({
  list,
  busy,
  onAdd,
  onDelete,
}: {
  list: SavedList
  busy: boolean
  onAdd: () => void
  onDelete: () => void
}) {
  const ids = [...new Set(list.items.map((i) => i.productId))]
  const { data: labels = {} } = useQuery(labelsByIdsQuery(ids))
  return (
    <article className="rounded-card bg-paper p-3.5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="flex items-center gap-1.5 text-[13px] font-bold">
            <ListChecks size={14} strokeWidth={1.8} className="text-leaf-700" aria-hidden="true" />
            {list.title}
          </p>
          <p className="text-[12px] text-ink-3">
            {list.items.length} {list.items.length === 1 ? 'line' : 'lines'}, prices checked at checkout
          </p>
        </div>
        <button
          type="button"
          onClick={onDelete}
          className="grid size-8 place-items-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-chilli-600"
          aria-label={`Delete ${list.title}`}
        >
          <Trash2 size={13} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {list.items.slice(0, 8).map((i) => (
          <span
            key={i.variantId}
            className="inline-flex items-center gap-1.5 rounded-full bg-paper-2/80 py-0.5 pr-2.5 pl-0.5 text-[12px] text-ink-2"
          >
            <span className="grid size-5 place-items-center rounded-full bg-paper text-[12px] font-bold text-ink-3">
              {i.qty}
            </span>
            {labels[i.productId]?.name ?? 'Item'}
          </span>
        ))}
      </div>
      <Button size="sm" className="mt-3" disabled={busy} onClick={onAdd}>
        Add all to cart
      </Button>
    </article>
  )
}
