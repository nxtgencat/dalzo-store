import { Link } from 'react-router'
import { Phone, Mail, MessageSquare, RotateCcw, Truck, ShieldCheck } from 'lucide-react'
import { brand } from '@/data/brand'
import { Accordion } from '@/ui/Accordion'
import { Button } from '@/ui/Button'

const TOPICS = [
  {
    value: 'missing',
    title: 'An item is missing from my order',
    content: <p>Tell us within 24 hours of delivery and we refund that line, no questions. Open the order, tap “Get help”, and pick the item.</p>,
  },
  {
    value: 'quality',
    title: 'The produce isn’t fresh',
    content: <p>Send us a photo within 24 hours. We refund the item and log it against the batch, so the same farm doesn’t slip through twice.</p>,
  },
  {
    value: 'slot',
    title: 'I need to change my slot',
    content: <p>Reschedule free until the window starts. After that, call us and we’ll see what the next van can carry.</p>,
  },
  {
    value: 'account',
    title: 'Change my phone number',
    content: <p>Phone is sign-in. In this demo, edit it under Profile. In production, changing it needs an OTP on the new number.</p>,
  },
]

export default function AccountHelp() {
  return (
    <div>
      <div className="border-b border-line pb-4">
        <h1 className="t-h2">Help</h1>
        <p className="mt-1 text-[12px] text-ink-3">Real people from 8 am to 9 pm, every day.</p>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <a href={brand.supportPhoneHref} className="rounded-card bg-paper p-3.5 shadow-card hover:bg-paper-2">
          <Phone size={16} strokeWidth={1.7} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-1.5 text-[12px] font-semibold">Call us</p>
          <p className="tnum text-[12px] text-ink-3">{brand.supportPhone}</p>
        </a>
        <a href={`mailto:${brand.supportEmail}`} className="rounded-card bg-paper p-3.5 shadow-card hover:bg-paper-2">
          <Mail size={16} strokeWidth={1.7} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-1.5 text-[12px] font-semibold">Email</p>
          <p className="text-[12px] text-ink-3">{brand.supportEmail}</p>
        </a>
        <div className="rounded-card bg-paper p-3.5 shadow-card">
          <MessageSquare size={16} strokeWidth={1.7} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-1.5 text-[12px] font-semibold">WhatsApp</p>
          <p className="text-[12px] text-ink-3">Demo: not connected</p>
        </div>
      </div>

      <section className="mt-6" aria-labelledby="help-topics">
        <h2 id="help-topics" className="text-[13px] font-bold">
          Common problems
        </h2>
        <Accordion items={TOPICS} className="mt-1" defaultOpen="missing" />
      </section>

      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        {[
          { icon: RotateCcw, label: 'Returns policy', href: '/returns' },
          { icon: Truck, label: 'Delivery areas', href: '/delivery' },
          { icon: ShieldCheck, label: 'Privacy', href: '/privacy' },
        ].map((l) => (
          <Button key={l.href} asChild variant="outline" size="sm" className="justify-start">
            <Link to={l.href}>
              <l.icon size={14} strokeWidth={1.8} aria-hidden="true" />
              {l.label}
            </Link>
          </Button>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-ink-3">
        Demo contact details. Replace them in <code className="rounded bg-paper-2 px-1 py-0.5 text-[12px]">src/data/brand.ts</code> before launch.
      </p>
    </div>
  )
}
