import { useState } from 'react'
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin, Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { addressesQuery, accountKeys } from '@/features/account/queries'
import { addressesRepository, usersRepository } from '@/data/repositories/users'
import { addressSchemaForm } from '@/features/checkout/schemas'
import type { AddressValues } from '@/features/checkout/schemas'
import { Dialog } from '@/ui/Dialog'
import { Sheet } from '@/ui/Sheet'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Field } from '@/ui/Field'
import { EmptyState } from '@/ui/EmptyState'
import { Skeleton } from '@/ui/Skeleton'
import { formatAddress } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { Address } from '@/data/schemas'

export default function AccountAddresses() {
  const { data, isPending } = useQuery(addressesQuery())
  const { data: account } = useQuery({ queryKey: ['user'], queryFn: () => usersRepository.getUser() })
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState<Address | null>(null)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState<Address | null>(null)

  const invalidate = () => queryClient.invalidateQueries({ queryKey: accountKeys.addresses })

  const remove = useMutation({
    mutationFn: (id: string) => addressesRepository.remove(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: accountKeys.addresses })
      const previous = queryClient.getQueryData<Address[]>(accountKeys.addresses)
      queryClient.setQueryData<Address[]>(accountKeys.addresses, (old) => old?.filter((a) => a.id !== id) ?? [])
      return { previous }
    },
    onError: (_e, _id, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(accountKeys.addresses, ctx.previous)
      toast('Could not delete that address')
    },
    onSuccess: () => {
      toast('Address removed')
      setDeleting(null)
    },
    onSettled: invalidate,
  })

  const setDefault = useMutation({
    mutationFn: (id: string) => addressesRepository.update(id, { isDefault: true }),
    onSuccess: () => {
      toast('Default address updated')
      invalidate()
    },
  })

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <h1 className="t-h2">Addresses</h1>
        <Button size="sm" onClick={() => setAdding(true)}>
          <Plus size={14} strokeWidth={2.4} aria-hidden="true" />
          Add address
        </Button>
      </div>
      <p className="mt-2 text-[12px] text-ink-3">Saved on this device for the demo.</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {isPending ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : data?.length ? (
          data.map((a) => (
            <article
              key={a.id}
              className={cn(
                'flex flex-col rounded-card p-3.5',
                a.isDefault ? 'bg-leaf-100/60 shadow-[inset_0_0_0_1.5px_var(--color-leaf-700)]' : 'bg-paper shadow-card',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} strokeWidth={1.8} className="text-leaf-700" aria-hidden="true" />
                  <p className="text-[13px] font-bold">{a.label}</p>
                </div>
                {a.isDefault && <span className="rounded-full bg-leaf-700 px-2 py-0.5 text-[12px] font-bold text-white">Default</span>}
              </div>
              <p className="mt-1.5 text-[12px] font-semibold">{a.name}</p>
              <p className="text-[12px] leading-snug text-ink-2">{formatAddress(a)}</p>
              <p className="tnum text-[12px] text-ink-3">+91 {a.phone}</p>
              <div className="mt-auto flex items-center gap-1 pt-2.5">
                <Button variant="ghost" size="sm" onClick={() => setEditing(a)} className="h-8 px-2 text-[12px]">
                  <Pencil size={12} strokeWidth={2} aria-hidden="true" />
                  Edit
                </Button>
                {!a.isDefault && (
                  <Button variant="ghost" size="sm" className="h-8 px-2 text-[12px]" onClick={() => setDefault.mutate(a.id)}>
                    Make default
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-auto h-8 px-2 text-[12px] text-chilli-600 hover:bg-chilli-100"
                  onClick={() => setDeleting(a)}
                >
                  <Trash2 size={12} strokeWidth={2} aria-hidden="true" />
                  Delete
                </Button>
              </div>
            </article>
          ))
        ) : (
          <div className="sm:col-span-2">
            <EmptyState
              title="No addresses saved"
              body="Add one now so checkout is one tap next time."
              action={<Button onClick={() => setAdding(true)}>Add your first address</Button>}
              compact
            />
          </div>
        )}
      </div>

      <AddressForm
        open={adding}
        onClose={() => setAdding(false)}
        defaults={{ name: account?.name, phone: account?.phone }}
        onSaved={() => {
          setAdding(false)
          invalidate()
        }}
      />
      {editing && (
        <AddressForm
          open
          address={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            invalidate()
          }}
        />
      )}

      <Dialog
        open={Boolean(deleting)}
        onOpenChange={(o) => !o && setDeleting(null)}
        title="Delete this address?"
        description="It will be removed from this device. This cannot be undone."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Keep it
            </Button>
            <Button variant="chilli" onClick={() => deleting && remove.mutate(deleting.id)} disabled={remove.isPending}>
              Delete address
            </Button>
          </>
        }
      >
        {deleting && (
          <div className="rounded-inner bg-paper-2/60 p-3 text-[12px]">
            <p className="font-semibold">{deleting.label}</p>
            <p className="text-ink-2">{formatAddress(deleting)}</p>
          </div>
        )}
      </Dialog>
    </div>
  )
}

function AddressForm({
  open,
  onClose,
  address,
  defaults,
  onSaved,
}: {
  open: boolean
  onClose: () => void
  address?: Address
  defaults?: { name?: string; phone?: string }
  onSaved: () => void
}) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchemaForm),
    defaultValues: address
      ? { ...address }
      : {
          label: 'Home',
          name: defaults?.name ?? '',
          phone: defaults?.phone ?? '',
          line1: '',
          line2: '',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '',
          isDefault: false,
        },
  })

  const submit = handleSubmit(async (v) => {
    if (address) {
      await addressesRepository.update(address.id, v)
      toast('Address updated')
    } else {
      await addressesRepository.create({ ...v })
      toast('Address added')
    }
    reset()
    onSaved()
  })

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()} title={address ? 'Edit address' : 'Add an address'}>
      <form onSubmit={submit} className="space-y-3" noValidate>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Label" htmlFor="ad-label" error={errors.label?.message}>
            <Input id="ad-label" placeholder="Home" {...register('label')} />
          </Field>
          <Field label="Pincode" htmlFor="ad-pin" error={errors.pincode?.message}>
            <Input id="ad-pin" inputMode="numeric" maxLength={6} placeholder="560038" {...register('pincode')} />
          </Field>
        </div>
        <Field label="Address line 1" htmlFor="ad-line1" error={errors.line1?.message}>
          <Input id="ad-line1" placeholder="Flat, building, street" {...register('line1')} />
        </Field>
        <Field label="Address line 2" htmlFor="ad-line2" optional>
          <Input id="ad-line2" placeholder="Area, landmark" {...register('line2')} />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="City" htmlFor="ad-city" error={errors.city?.message}>
            <Input id="ad-city" {...register('city')} />
          </Field>
          <Field label="State" htmlFor="ad-state" error={errors.state?.message}>
            <Input id="ad-state" {...register('state')} />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Recipient" htmlFor="ad-name" error={errors.name?.message}>
            <Input id="ad-name" {...register('name')} />
          </Field>
          <Field label="Phone" htmlFor="ad-phone" error={errors.phone?.message}>
            <Input id="ad-phone" inputMode="numeric" {...register('phone')} />
          </Field>
        </div>
        <label className="flex items-center gap-2 text-[12px]">
          <input type="checkbox" {...register('isDefault')} className="size-4 accent-[var(--color-leaf-700)]" />
          Make this my default address
        </label>
        <Button type="submit" block size="lg" disabled={isSubmitting}>
          {address ? 'Save changes' : 'Save address'}
        </Button>
      </form>
    </Sheet>
  )
}
