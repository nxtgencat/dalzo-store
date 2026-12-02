import { pincodeArea, pincodes } from '@/data/db/pincodes'
import { delay } from '@/data/network'

export const pincodesRepository = {
  async check(pincode: string): Promise<{
    serviceable: boolean
    area?: string
    city?: string
    etaDays?: number
  }> {
    await delay(180)
    if (!/^\d{6}$/.test(pincode)) return { serviceable: false }
    const found = pincodeArea(pincode)
    if (!found) return { serviceable: false }
    return {
      serviceable: true,
      area: found.area,
      city: found.city,
      etaDays: found.etaDays,
    }
  },
  async popular(): Promise<{ pincode: string; area: string }[]> {
    return pincodes.slice(0, 6).map((p) => ({ pincode: p.pincode, area: p.area }))
  },
}
