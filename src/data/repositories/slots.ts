import { buildSlots } from '@/data/db/slots'
import { delay, clone } from '@/data/network'
import type { Slot } from '@/data/schemas'

export const slotsRepository = {
  async list(): Promise<Slot[]> {
    await delay(120)
    return clone(buildSlots())
  },
}
