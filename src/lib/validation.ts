import { z } from 'zod'

export const industries = [
  'IT Services',
  'Software',
  'Finance',
  'Healthcare',
  'Education',
  'Manufacturing',
  'Retail',
  'Telecommunications',
  'Consulting',
  'Other',
] as const

export const accountSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters').max(100, 'Use 100 characters or fewer'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().min(7, 'Enter a valid phone number').max(25, 'Phone number is too long')
    .refine((value) => /^\+?[0-9\s().-]+$/.test(value) && value.replace(/\D/g, '').length >= 7, 'Enter a valid international phone number'),
  website: z.string().trim().refine((value) => {
    if (!value) return true
    try {
      const candidate = value.match(/^https?:\/\//i) ? value : `https://${value}`
      new URL(candidate)
      return true
    } catch {
      return false
    }
  }, 'Enter a valid website URL'),
  industry: z.enum(industries, { error: 'Select an industry' }),
  status: z.enum(['Active', 'Inactive'], { error: 'Select an account status' }),
  remark: z.string().max(250, 'Use 250 characters or fewer'),
})

export type AccountFormValues = z.infer<typeof accountSchema>
