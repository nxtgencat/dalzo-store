import type { Slot } from '@/data/schemas'

const WINDOWS = ['7–9 am', '10 am–12 pm', '12–2 pm', '2–4 pm', '4–6 pm', '6–8 pm', '8–10 pm']

const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

/** Generated for the next three days so fixtures never go stale. */
export function buildSlots(now = new Date()): Slot[] {
  const out: Slot[] = []
  let i = 0
  let offset = 0
  while (i < 3) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset)
    offset += 1
    const dayIndex = d.getDay()
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const dayLabel = offset === 1 ? 'Today' : offset === 2 ? 'Tomorrow' : DAY[dayIndex]
    const dateLabel = `${d.getDate()} ${MONTH[d.getMonth()]}`
    const isToday = offset === 1
    WINDOWS.forEach((window, w) => {
      const startHour = parseInt(window, 10)
      if (isToday && startHour < now.getHours() + 2) return
      const capacity = 24
      const seedN = (dayIndex * 7 + w * 3 + offset) % 9
      const full = seedN === 0 || (offset === 2 && w === 5)
      out.push({
        id: `${date}-${w}`,
        date,
        dayLabel,
        dateLabel,
        window,
        capacity,
        booked: full ? capacity : Math.min(capacity - 2, seedN * 2),
      })
    })
    i += 1
  }
  return out
}

export const slots = buildSlots()

export const slotDays = (all: Slot[]) => {
  const groups: { date: string; dayLabel: string; dateLabel: string }[] = []
  for (const s of all) {
    if (!groups.some((g) => g.date === s.date)) {
      groups.push({ date: s.date, dayLabel: s.dayLabel, dateLabel: s.dateLabel })
    }
  }
  return groups
}
