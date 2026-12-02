import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { Placeholder } from '@/ui/Placeholder'
import { Sticker } from '@/ui/Sticker'
import { Button } from '@/ui/Button'
import { cn } from '@/lib/cn'
import type { Tint, Shape } from '@/data/schemas'

const CRATE: { tone: Tint; shape: Shape; label: string; className: string; w: string; tilt: string }[] = [
  {
    tone: 'veg',
    shape: 'leafy',
    label: 'Spinach',
    className: 'left-[1%] top-[7%] z-20',
    w: 'w-[44%]',
    tilt: '-4deg',
  },
  {
    tone: 'fruit',
    shape: 'round',
    label: 'Tomatoes',
    className: 'right-[1%] top-[2%] z-10',
    w: 'w-[42%]',
    tilt: '3deg',
  },
  {
    tone: 'dairy',
    shape: 'bottle',
    label: 'Fresh milk',
    className: 'left-[5%] bottom-[4%] z-30',
    w: 'w-[30%]',
    tilt: '2deg',
  },
  {
    tone: 'bakery',
    shape: 'loaf',
    label: 'Sourdough',
    className: 'right-[3%] bottom-[2%] z-20',
    w: 'w-[45%]',
    tilt: '-2.5deg',
  },
  {
    tone: 'spice',
    shape: 'jar',
    label: 'Turmeric',
    className: 'left-[42%] top-[36%] z-40',
    w: 'w-[24%]',
    tilt: '5deg',
  },
]

const SLOTS = [
  { day: 'Today', window: '6–8 pm' },
  { day: 'Tomorrow', window: '7–9 am' },
  { day: 'Tomorrow', window: '4–6 pm' },
]

export function Hero() {
  const reduced = useReducedMotion()

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, ease: [0.2, 0, 0, 1] as const, delay },
        }

  return (
    <section className="container-haat relative pt-7 pb-8 md:flex md:min-h-[calc(100svh-128px)] md:items-center md:pt-6 md:pb-10" aria-labelledby="hero-heading">
      <div className="grid items-center gap-8 md:grid-cols-[1.06fr_0.94fr] md:gap-8 lg:gap-12">
        <div className="max-w-[662px]">
          <motion.h1 id="hero-heading" className="t-hero" {...rise(0.02)}>
            The week’s groceries, sorted.
          </motion.h1>

          <motion.p className="t-lead mt-5 max-w-[26rem] md:mt-6" {...rise(0.1)}>
            Produce from this morning’s mandi, the staples you reorder weekly, and a delivery slot
            you choose.
          </motion.p>

          <motion.div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-7" {...rise(0.18)}>
            <Button size="lg" asChild className="group">
              <Link to="/c/vegetables">
                Start shopping
                <ArrowRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform duration-150 ease-haat group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Link
              to="/offers"
              className="text-[15px] font-semibold text-leaf-700 underline decoration-1 underline-offset-[5px] transition-colors duration-150 hover:text-leaf-900"
            >
              See today’s deals
            </Link>
          </motion.div>

          <motion.div className="mt-8 md:mt-10" {...rise(0.26)}>
            <div className="hairline flex flex-wrap items-center gap-1.5 pt-4 md:gap-2">
              <span className="mr-0.5 shrink-0 text-[13px] font-semibold text-ink-2">Slots open</span>
              {SLOTS.map((slot, i) => (
                <Link
                  key={slot.day + slot.window}
                  to="/checkout"
                  className={cn(
                    'press inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-paper px-2.5 text-[12px] font-semibold text-ink ring-line transition-colors duration-150 hover:bg-paper-2 md:gap-1.5 md:px-3',
                    i === 2 && 'hidden sm:inline-flex',
                  )}
                >
                  <span className="size-1.5 rounded-full bg-leaf-500" aria-hidden="true" />
                  <span className="text-ink-3">{slot.day.replace('Tomorrow', 'Tmrw')}</span>
                  <span className="tnum">{slot.window}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] md:max-w-none">
          <div className="relative aspect-[10/6.9] w-full sm:aspect-[10/8.2] md:aspect-[10/9]">
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
              className="absolute inset-x-[3%] bottom-0 h-[94%] rounded-[26px] bg-paper-2 shadow-[inset_0_0_0_1px_rgb(20_32_26/0.05)]"
            >
              <div className="absolute inset-x-4 top-6 h-px bg-ink/10" />
              <div className="absolute inset-x-4 top-9 h-px bg-ink/10" />
              <div className="absolute inset-x-4 bottom-6 h-px bg-ink/10" />
            </motion.div>

            {CRATE.map((item, i) => (
              <motion.div
                key={item.label}
                className={`absolute ${item.className} ${item.w}`}
                style={{ rotate: item.tilt }}
                initial={reduced ? false : { opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  duration: 0.45,
                  bounce: 0,
                  delay: 0.16 + i * 0.07,
                }}
              >
                <div className="rounded-[16px] bg-paper p-1.5 shadow-card">
                  <Placeholder tone={item.tone} shape={item.shape} label="" className="!rounded-[11px]" compact />
                </div>
              </motion.div>
            ))}

            <motion.div
              className="absolute top-[3%] left-[30%] z-50"
              style={{ rotate: '-5deg' }}
              initial={reduced ? false : { opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1], delay: 0.62 }}
            >
              <Sticker tone="chilli" className="text-[13px]">
                Fresh today
              </Sticker>
            </motion.div>

            <motion.div className="absolute right-[2%] bottom-[17%] z-50" style={{ rotate: '4deg' }} {...rise(0.56)}>
              <div className="rounded-[8px] bg-paper px-3 py-2 shadow-card">
                <p className="tnum text-[14px] leading-tight font-extrabold">₹32</p>
                <p className="text-[12px] leading-tight text-ink-3">500 g tomatoes</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
