import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Tell us who to address the order to.'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number.'),
  email: z.union([z.string().trim().email('Check the email address.'), z.literal('')]).optional(),
})

export type ContactValues = z.infer<typeof contactSchema>

export const addressSchemaForm = z.object({
  label: z.string().trim().min(2, 'Give this address a name, like Home or Work.'),
  name: z.string().trim().min(2, 'Enter the recipient’s name.'),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number.'),
  line1: z.string().trim().min(5, 'Flat, building and street are needed.'),
  line2: z.string().trim(),
  city: z.string().trim().min(2, 'Enter the city.'),
  state: z.string().trim().min(2, 'Enter the state.'),
  pincode: z.string().trim().regex(/^\d{6}$/, 'A pincode is 6 digits.'),
  isDefault: z.boolean(),
})

export type AddressValues = z.infer<typeof addressSchemaForm>

export const upiSchema = z.object({
  vpa: z
    .string()
    .trim()
    .regex(/^[\w.-]{2,}@[a-z]{2,}$/i, 'A UPI ID looks like name@bank.'),
})

export const cardSchema = z.object({
  cardNumber: z.string().trim().regex(/^\d{4} \d{4} \d{4} \d{4}$/, 'Enter the 16-digit card number.'),
  expiry: z.string().trim().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY.'),
  cvv: z.string().trim().regex(/^\d{3,4}$/, 'CVV is 3 or 4 digits.'),
  nameOnCard: z.string().trim().min(2, 'Enter the name on the card.'),
})

export type CardValues = z.infer<typeof cardSchema>

export function useContactForm(defaults?: Partial<ContactValues>) {
  return useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', email: '', ...defaults },
    mode: 'onSubmit',
  })
}
