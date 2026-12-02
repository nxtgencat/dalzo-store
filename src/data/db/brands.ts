import type { Brand } from '@/data/schemas'

export const brands: Brand[] = [
  { id: 'haat-farm', name: 'Haat Farm', note: 'Our own sourcing label' },
  { id: 'haat-kitchen', name: 'Haat Kitchen', note: 'Prepared in our kitchen' },
  { id: 'amul', name: 'Amul' },
  { id: 'mother-dairy', name: 'Mother Dairy' },
  { id: 'britannia', name: 'Britannia' },
  { id: 'aashirvaad', name: 'Aashirvaad' },
  { id: 'tata-sampann', name: 'Tata Sampann' },
  { id: 'daawat', name: 'Daawat' },
  { id: 'fortune', name: 'Fortune' },
  { id: 'mdh', name: 'MDH' },
  { id: 'everest', name: 'Everest' },
  { id: 'haldirams', name: "Haldiram's" },
  { id: 'bingo', name: 'Bingo' },
  { id: 'nescafe', name: 'Nescafé' },
  { id: 'tata-tea', name: 'Tata Tea' },
  { id: 'real', name: 'Real' },
  { id: 'mccain', name: 'McCain' },
  { id: 'licious', name: 'Licious' },
  { id: 'pampers', name: 'Pampers' },
  { id: 'mamaearth', name: 'Mamaearth' },
  { id: 'sirona', name: 'Sirona' },
  { id: '24-mantra', name: '24 Mantra Organic' },
  { id: 'organic-india', name: 'Organic India' },
  { id: 'milky-mist', name: 'Milky Mist' },
  { id: 'the-bakery', name: 'The Baker’s Dozen' },
]

export const brandById = (id: string) => brands.find((b) => b.id === id)
