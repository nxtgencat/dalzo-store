import { Link, useParams } from 'react-router'
import { brand } from '@/data/brand'
import { DemoMark } from '@/ui/DemoMark'
import { Button } from '@/ui/Button'
import { NotFoundPage } from './NotFoundPage'

type StaticContent = {
  title: string
  intro: string
  sections: { heading: string; body: string[] }[]
  aside?: string
}

const PAGES: Record<string, StaticContent> = {
  about: {
    title: 'About Haat',
    intro:
      'Haat is a demo storefront for a neighbourhood grocery that behaves like a market stall: produce picked at dawn, staples priced honestly, and a person you can call.',
    sections: [
      {
        heading: 'Why we exist',
        body: [
          'The weekly grocery shop is a chore made of a hundred small decisions. Haat tries to make the default right: the same tomatoes, the same dal, the same paneer, so you can stop deciding and get on with the week.',
          'This build is a prototype. The shelves, prices, ratings and delivery promises are demo content; the design and flow are what the owner will take to market.',
        ],
      },
      {
        heading: 'How we source',
        body: [
          'Produce comes from a small set of farms around Bengaluru, with named origins on each product page. Pantry goods come from distributors we name on the pack.',
          'In the demo, every product records origin, shelf life and storage so the pattern is visible before real photography and supplier contracts land.',
        ],
      },
    ],
    aside: 'Demo copy. Real company history, team names and licence numbers belong here before launch.',
  },
  contact: {
    title: 'Contact',
    intro: 'A question about an order, or a pincode you want added? We answer every message.',
    sections: [
      {
        heading: 'Call or write',
        body: [
          `Phone: ${brand.supportPhone} — ${brand.supportHours}.`,
          `Email: ${brand.supportEmail}. For order issues include the order number, which starts with HT.`,
          'Address: 14 Market Lane, Indiranagar, Bengaluru 560038 (demo address).',
        ],
      },
      {
        heading: 'Order problems',
        body: ['Open the order from your account and use “Get help with this order”, or call us. Missing or poor-quality items are refunded within 24 hours.'],
      },
    ],
    aside: 'Demo copy. Replace contact strings in src/data/brand.ts.',
  },
  faq: {
    title: 'FAQ',
    intro: 'Delivery, substitutions, returns and slots. If something is missing here, ask.',
    sections: [
      {
        heading: 'Delivery and slots',
        body: [
          `We deliver in two-hour windows, seven days a week. Orders before 4 pm can take a same-day slot. Slots fill up and full ones are shown disabled at checkout with the reason.`,
          `Delivery is free over ₹${brand.freeDeliveryThresholdPaise / 100}. Below that, flat ₹${brand.deliveryFeePaise / 100}. A ₹${brand.handlingFeePaise / 100} handling fee applies to every order.`,
        ],
      },
      {
        heading: 'If something is out of stock',
        body: ['At checkout you choose: replace with a similar item, call first, or refund that line. We never swap silently.'],
      },
      {
        heading: 'Returns and refunds',
        body: ['Produce: tell us within 24 hours, with a photo if you can. Packaged goods: 3 days, unopened. Refunds go back to the original method, or to your wallet.'],
      },
    ],
  },
  delivery: {
    title: 'Delivery',
    intro: 'Two-hour windows, seven days a week, in Bengaluru for now.',
    sections: [
      {
        heading: 'Serviceable pincodes',
        body: [
          'Indiranagar, MG Road, Koramangala, BTM Layout, HSR Layout, Bellandur, Whitefield, Marathahalli, Hebbal, Rajajinagar, Jayanagar, Banashankari, Yelahanka and RR Nagar.',
          'This demo holds 15 pincodes. Anything else is “not serviceable yet” and the location sheet suggests nearby ones.',
        ],
      },
      {
        heading: 'How the day works',
        body: [
          'Produce is cut in the morning. Orders before 4 pm can take a same-day slot; later orders take the next available.',
          'Slots are capped by capacity and full windows are disabled at checkout rather than hidden.',
        ],
      },
    ],
    aside: 'Demo serviceability. Replace the pincode list in src/data/db/pincodes.ts.',
  },
  returns: {
    title: 'Returns and refunds',
    intro: 'If it isn’t right, it shouldn’t be billed.',
    sections: [
      {
        heading: 'Fresh produce and meat',
        body: [
          'Tell us within 24 hours of delivery. Send a photo if you can. We refund that item in full and do not ask you to return it.',
        ],
      },
      {
        heading: 'Packaged and household goods',
        body: [
          'Return unopened packs within 3 days. We pick them up on the next available slot and refund within 24 hours of collection.',
        ],
      },
      {
        heading: 'Where refunds go',
        body: ['Back to the original payment method, typically 3 to 5 working days, or instantly to your Haat wallet if you prefer.'],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: 'Plain terms for a demo storefront.',
    sections: [
      {
        heading: 'This is a demonstration',
        body: [
          'Haat is a front-end prototype. Orders are not fulfilled, payments are not taken, and all prices, ratings, product facts and delivery promises are sample data.',
        ],
      },
      {
        heading: 'If this goes live',
        body: [
          'The owner must replace these terms with reviewed ones, publish the licence number and grievance officer, and connect real payment processing.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy',
    intro: 'What a demo store keeps, and what a real one must.',
    sections: [
      {
        heading: 'What this demo stores',
        body: [
          'On your device only: your basket, wishlist, saved auth session, addresses, demo orders and recent searches. No analytics, no third-party scripts, no cookies beyond local storage.',
          'Clearing the demo data from the footer resets everything.',
        ],
      },
      {
        heading: 'What a live store would need',
        body: [
          'Consent for marketing messages, a retention policy for addresses and order data, an account deletion path, and a processor agreement for payments. None of that is implemented here.',
        ],
      },
    ],
  },
  brands: {
    title: 'Brands on the shelf',
    intro: 'A demo list of the labels we stock. Real logo files go in the marquee later.',
    sections: [
      {
        heading: 'Why a limited list',
        body: [
          'A shorter shelf is easier to keep in stock and easier to explain. We pick one or two trusted labels per category rather than every variant on the market.',
          'The marquee and brand facets on the listing pages use these names; the wordmarks are text placeholders.',
        ],
      },
    ],
  },
}

export default function StaticPage() {
  const { page = '' } = useParams()
  const content = PAGES[page]
  if (!content) return <NotFoundPage />

  return (
    <article className="container-haat py-8 md:py-12">
      <div className="grid gap-8 md:grid-cols-[1fr_300px] md:gap-16">
        <div className="max-w-[62ch]">
          <div className="flex items-center gap-2">
            <p className="text-[12px] font-semibold text-ink-3">{brand.name}</p>
            <DemoMark />
          </div>
          <h1 className="t-h1 mt-1">{content.title}</h1>
          <p className="t-lead mt-3">{content.intro}</p>
          <div className="mt-8 space-y-7">
            {content.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="t-h3">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-2 text-[14px] leading-relaxed text-ink-2">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
        <aside className="space-y-4 md:pt-16">
          {content.aside && <p className="rounded-inner bg-paper-2/70 p-3 text-[12px] leading-relaxed text-ink-2">{content.aside}</p>}
          <div className="rounded-inner bg-leaf-900 p-4 text-paper">
            <p className="text-[12px] font-bold">Still need a hand?</p>
            <p className="mt-1 text-[12px] leading-relaxed text-leaf-200">{brand.supportHours}. Call us on {brand.supportPhone}.</p>
            <Button asChild variant="turmeric" size="sm" className="mt-3">
              <Link to="/account/help">Support</Link>
            </Button>
          </div>
        </aside>
      </div>
    </article>
  )
}
