import { useQuery } from '@tanstack/react-query'
import { Clock, Users, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { recipesQuery } from '@/features/home/queries'
import { useCart } from '@/state/cart'
import { money } from '@/lib/money'
import { SectionHeading } from '@/ui/Sticker'
import { Skeleton } from '@/ui/Skeleton'
import { Placeholder } from '@/ui/Placeholder'
import { Reveal } from '@/motion/Reveal'
import { announce } from '@/lib/a11y'
import type { HydratedRecipe } from '@/data/repositories/recipes'

export function CookTonight() {
  const { data, isPending } = useQuery(recipesQuery())

  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="cook-heading">
      <SectionHeading
        id="cook-heading"
        title="Cook tonight"
        description="Three dinners with the shopping list already done."
      />
      <Reveal className="grid gap-3 md:grid-cols-3 md:gap-4">
        {isPending
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-card p-3 shadow-card">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="mt-4 h-4 w-2/3" rounded="rounded-full" />
              </div>
            ))
          : data?.slice(0, 3).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
      </Reveal>
    </section>
  )
}

function RecipeCard({ recipe }: { recipe: HydratedRecipe }) {
  const add = useCart((s) => s.add)

  const addAll = () => {
    recipe.items.forEach((item) => add(item.productId, item.variantId, item.qty))
    toast(`${recipe.title} ingredients added`, {
      description: `${recipe.items.length} items, ${money(recipe.totalPaise)}`,
      action: {
        label: 'Undo',
        onClick: () => {
          recipe.items.forEach((item) => useCart.getState().setQty(item.variantId, 0))
        },
      },
    })
    announce(`${recipe.title} ingredients added to basket`)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-card bg-paper shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="relative">
        <Placeholder tone={recipe.tint} shape={recipe.shape} ratio="4/3" className="!rounded-none" compact />
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-2.5 py-1 text-[12px] font-semibold text-ink backdrop-blur-[2px]">
          <Clock size={11} strokeWidth={2} aria-hidden="true" />
          {recipe.minutes} min
          <span className="text-ink-3">·</span>
          <Users size={11} strokeWidth={2} aria-hidden="true" />
          {recipe.serves}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[17px] font-bold leading-tight">{recipe.title}</h3>
        <p className="mt-1 text-[13px] leading-snug text-ink-2">{recipe.blurb}</p>
        <p className="mt-2 text-[12px] text-ink-3">{recipe.holds}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="tnum text-[13px] font-bold">{money(recipe.totalPaise)}</span>
          <button
            type="button"
            onClick={addAll}
            className="press inline-flex h-9 items-center gap-1 rounded-full px-3 text-[12px] font-semibold text-leaf-700 shadow-[inset_0_0_0_1px_rgb(30_74_51/0.35)] transition-colors duration-150 hover:bg-leaf-100"
          >
            <Plus size={13} strokeWidth={2.4} aria-hidden="true" />
            Add ingredients
          </button>
        </div>
      </div>
    </article>
  )
}
