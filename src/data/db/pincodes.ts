export type PincodeArea = {
  pincode: string
  area: string
  city: string
  state: string
  etaDays: number
}

/** DEMO serviceability list. Anything else is "not serviceable yet". */
export const pincodes: PincodeArea[] = [
  { pincode: '560038', area: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560001', area: 'MG Road', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560034', area: 'Koramangala', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560095', area: 'Koramangala 5th Block', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560076', area: 'BTM Layout', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560102', area: 'HSR Layout', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560103', area: 'Bellandur', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560066', area: 'Whitefield', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560037', area: 'Marathahalli', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560024', area: 'Hebbal', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560010', area: 'Rajajinagar', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560041', area: 'Jayanagar', city: 'Bengaluru', state: 'Karnataka', etaDays: 0 },
  { pincode: '560085', area: 'Banashankari', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560064', area: 'Yelahanka', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
  { pincode: '560098', area: 'RR Nagar', city: 'Bengaluru', state: 'Karnataka', etaDays: 1 },
]

export const pincodeArea = (pincode: string) => pincodes.find((p) => p.pincode === pincode)
