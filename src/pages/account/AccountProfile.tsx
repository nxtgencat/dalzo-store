import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { usersRepository } from '@/data/repositories/users'
import { userQuery, homeKeys } from '@/features/home/queries'
import { useAuth } from '@/state/auth'
import { Skeleton } from '@/ui/Skeleton'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Field } from '@/ui/Field'
import { cn } from '@/lib/cn'
import type { User } from '@/data/schemas'

type Values = {
  name: string
  phone: string
  email: string
}

const DIETS = ['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'No preferences']

export default function AccountProfile() {
  const { data: user, isPending } = useQuery(userQuery())
  const queryClient = useQueryClient()
  const authUser = useAuth((s) => s.user)
  const signIn = useAuth((s) => s.signIn)

  const { register, handleSubmit, formState: { isSubmitting } } = useForm<Values>({
    values: user
      ? { name: user.name, phone: user.phone, email: user.email }
      : { name: authUser?.name ?? '', phone: authUser?.phone ?? '', email: '' },
  })

  const save = handleSubmit(async (values) => {
    await usersRepository.updateUser({ ...values })
    await queryClient.invalidateQueries({ queryKey: homeKeys.user })
    signIn(values.phone, values.name)
    toast('Profile saved')
  })

  const saveUser = async (patch: Partial<User>) => {
    await usersRepository.updateUser(patch)
    await queryClient.invalidateQueries({ queryKey: homeKeys.user })
  }

  if (isPending) return <Skeleton className="h-96 w-full" />

  return (
    <div>
      <div className="border-b border-line pb-4">
        <h1 className="t-h2">Profile</h1>
        <p className="mt-1 text-[12px] text-ink-3">Saved on this device for the demo.</p>
      </div>

      <form onSubmit={save} className="mt-4 max-w-lg space-y-3">
        <Field label="Name" htmlFor="p-name">
          <Input id="p-name" autoComplete="name" {...register('name')} />
        </Field>
        <Field label="Mobile number" htmlFor="p-phone" hint="This is your sign-in.">
          <Input id="p-phone" inputMode="numeric" autoComplete="tel" {...register('phone')} />
        </Field>
        <Field label="Email" htmlFor="p-email" optional>
          <Input id="p-email" type="email" autoComplete="email" {...register('email')} />
        </Field>
        <div>
          <p className="text-sm font-semibold text-ink">Dietary preferences</p>
          <p className="mt-0.5 text-[12px] text-ink-3">Used to sort suggestions, not to hide products.</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {DIETS.map((d) => {
              const active = user?.diet.includes(d)
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    saveUser({
                      diet: active
                        ? (user?.diet ?? []).filter((x) => x !== d)
                        : [...(user?.diet ?? []).filter((x) => x !== 'No preferences'), d],
                    })
                  }
                  className={cn(
                    'press inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold',
                    active ? 'bg-ink text-paper' : 'bg-paper text-ink-2 ring-line',
                  )}
                >
                  {d}
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-inner bg-paper-2/60 p-3">
          <p className="text-[12px] font-semibold">Notifications</p>
          {([
            ['orderUpdates', 'Order and delivery updates'],
            ['offers', 'Offers and coupons'],
            ['newArrivals', 'New arrivals'],
          ] as const).map(([key, label]) => (
            <label key={key} className="mt-2 flex items-center justify-between gap-2 text-[12px] text-ink-2">
              {label}
              <input
                type="checkbox"
                checked={Boolean(user?.notifications[key])}
                onChange={(e) => saveUser({ notifications: { ...(user?.notifications as User['notifications']), [key]: e.target.checked } })}
                className="size-4 accent-[var(--color-leaf-700)]"
              />
            </label>
          ))}
          <p className="mt-2 text-[12px] text-ink-3">Demo toggles: nothing is sent.</p>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          Save profile
        </Button>
      </form>
    </div>
  )
}
