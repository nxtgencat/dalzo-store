/**
 * Brand and business constants.
 *
 * DEMO NOTICE: every promise, threshold, fee and contact detail below is demo
 * content for the prototype. Replace with the owner's real values before launch.
 */
export const brand = {
  name: 'Haat',
  tagline: 'The weekly market, sorted.',
  description:
    'Fresh produce, everyday staples and the brands you already trust, picked the same morning and delivered in a slot you choose.',

  freeDeliveryThresholdPaise: 49900,
  deliveryFeePaise: 3900,
  handlingFeePaise: 900,
  codFeePaise: 2900,
  codLimitPaise: 300000,
  maxQtyPerLine: 20,

  deliveryPromise: 'Same-day delivery on orders placed before 4 pm',
  slotsNote: 'Two-hour windows, seven days a week',

  supportPhone: '+91 90000 00000',
  supportPhoneHref: 'tel:+919000000000',
  supportEmail: 'help@haat.demo',
  supportHours: 'Every day, 8 am to 9 pm',

  address: 'Haat Retail Pvt Ltd (demo), 14 Market Lane, Indiranagar, Bengaluru 560038',
  licenceNumber: 'Licence number: add before launch',
  gstNote: 'All prices include GST.',

  announcement: 'Free delivery over ₹499 · Same-day slots before 4 pm',
  announcementShort: 'Free delivery over ₹499',

  pincodeExample: '560038',
  demoOtp: '123456',

  trust: [
    {
      title: 'Picked this morning',
      body: 'Produce leaves the mandi at dawn and reaches you the same day.',
    },
    {
      title: 'Prices you can check',
      body: 'MRP, our price and the per-kilo rate sit on every tag.',
    },
    {
      title: 'Free delivery over ₹499',
      body: 'Below that, a flat ₹39. No surprise charges at checkout.',
    },
    {
      title: 'Easy returns',
      body: 'Something not fresh? Tell us within 24 hours for a refund.',
    },
  ],

  social: [
    { label: 'Instagram', href: '#' },
    { label: 'WhatsApp', href: '#' },
  ],

  demoLabel: 'Demo store · orders are not real',
} as const

export const FREE_DELIVERY_THRESHOLD = brand.freeDeliveryThresholdPaise
