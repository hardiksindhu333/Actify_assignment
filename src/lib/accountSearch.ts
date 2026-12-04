import type { Account } from '../features/accounts/accountTypes'

export function filterAccounts(accounts: Account[], query: string): Account[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()
  if (!normalizedQuery) return accounts

  return accounts.filter((account) =>
    [
      account.name,
      account.email,
      account.phone,
      account.website,
      account.industry,
      account.status,
      account.remark,
    ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery)),
  )
}
