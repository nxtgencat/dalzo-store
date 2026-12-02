import { Accordion } from '@/ui/Accordion'
import { Button } from '@/ui/Button'
import { Sticker } from '@/ui/Sticker'
import { Placeholder } from '@/ui/Placeholder'
import { brand } from '@/data/brand'
import { Link } from 'react-router'
import { Phone } from 'lucide-react'

const ITEMS = [
  {
    value: 'delivery',
    title: 'When will my order arrive?',
    content: (
      <p>
        Pick a two-hour window at checkout, from 7 am to 10 pm, today or the next two days. Orders
        placed after 4 pm move to the next available slot. This is a demo store, so no one is
        actually coming.
      </p>
    ),
  },
  {
    value: 'subs',
    title: 'What if something is out of stock?',
    content: (
      <p>
        Choose what you’d prefer at checkout: a close substitute, a call first, or a refund for that
        line. Out-of-stock lines are never silently replaced.
      </p>
    ),
  },
  {
    value: 'returns',
    title: 'Can I return produce?',
    content: (
      <p>
        Yes. Tell us within 24 hours of delivery if something isn’t fresh and we refund that item
        without asking for it back. Sealed packaged goods can be returned within 3 days.
      </p>
    ),
  },
  {
    value: 'slots',
    title: 'How do delivery slots work?',
    content: (
      <p>
        Slots are two-hour windows and each has a capacity. Full windows are shown greyed out with
        the reason, so you don’t pick a time we can’t keep. {brand.slotsNote}.
      </p>
    ),
  },
  {
    value: 'fees',
    title: 'What does delivery cost?',
    content: (
      <p>
        Free over ₹499. Below that, a flat ₹39. A ₹9 handling fee applies to every order, and cash on
        delivery adds ₹29. Everything is shown before you pay.
      </p>
    ),
  },
]

export function HomeFaq() {
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="faq-heading">
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <div>
          <h2 id="faq-heading" className="t-h2">
            Questions, answered
          </h2>
          <p className="t-small mt-1 text-ink-2">
            Delivery, substitutions and what happens when something isn’t right.
          </p>
          <div className="mt-5 rounded-card bg-paper-2/70 p-4">
            <div className="flex items-start gap-3">
              <Placeholder tone="veg" shape="leafy" className="size-12 shrink-0" compact />
              <div>
                <p className="text-[13px] font-bold">Still not sure?</p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-ink-2">
                  Call us on {brand.supportPhone}. {brand.supportHours}.
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/contact">
                  <Phone size={13} strokeWidth={2} aria-hidden="true" />
                  Contact us
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/faq">All questions</Link>
              </Button>
            </div>
          </div>
          <Sticker tone="turmeric" className="mt-4 !rotate-[-2deg] text-[12px]">
            Free delivery over ₹499
          </Sticker>
        </div>
        <Accordion items={ITEMS} defaultOpen="delivery" />
      </div>
    </section>
  )
}
