import { brand } from '@/data/brand'
import type { Address } from '@/data/schemas'

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '').slice(-10)
  if (digits.length !== 10) return phone
  return `${digits.slice(0, 5)} ${digits.slice(5)}`
}

export const formatAddress = (a: Address) =>
  [a.line1, a.line2, a.city, a.state, a.pincode].filter(Boolean).join(', ')

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(
    new Date(iso),
  )

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso))

export const deliveryPromise = brand.deliveryPromise

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export const plural = (n: number, one: string, many = `${one}s`) =>
  `${n} ${n === 1 ? one : many}`
