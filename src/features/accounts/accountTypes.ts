export type AccountStatus = 'Active' | 'Inactive'
export type AccountIndustry =
  | 'IT Services'
  | 'Software'
  | 'Finance'
  | 'Healthcare'
  | 'Education'
  | 'Manufacturing'
  | 'Retail'
  | 'Telecommunications'
  | 'Consulting'
  | 'Other'

export interface Account {
  id: string
  name: string
  email: string
  phone: string
  website: string
  industry: AccountIndustry
  status: AccountStatus
  remark: string
}

export type AccountInput = Omit<Account, 'id'>
