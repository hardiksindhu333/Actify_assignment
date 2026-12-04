import { describe, expect, it } from 'vitest'
import reducer, { addAccount, deleteAccount, updateAccount } from './accountsSlice'
import { mockAccounts } from './mockAccounts'

describe('accounts reducer', () => {
  it('adds, updates, and deletes accounts', () => {
    const newAccount = {
      id: 'test-account',
      name: 'Test Account',
      email: 'hello@test.example',
      phone: '+1 202 555 0144',
      website: '',
      industry: 'Software' as const,
      status: 'Active' as const,
      remark: '',
    }

    const added = reducer(mockAccounts, addAccount(newAccount))
    expect(added).toHaveLength(mockAccounts.length + 1)
    expect(added[0]).toEqual(newAccount)

    const updated = reducer(added, updateAccount({ ...newAccount, name: 'Updated Account' }))
    expect(updated[0]?.name).toBe('Updated Account')

    const deleted = reducer(updated, deleteAccount(newAccount.id))
    expect(deleted).toHaveLength(mockAccounts.length)
    expect(deleted.some((account) => account.id === newAccount.id)).toBe(false)
  })
})
