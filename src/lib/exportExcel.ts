import type { Account } from '../features/accounts/accountTypes'
import { filterAccounts } from './accountSearch'

export async function exportAccountsToExcel(accounts: Account[], query: string): Promise<number> {
  const matchingAccounts = filterAccounts(accounts, query)
  if (matchingAccounts.length === 0) return 0

  const XLSX = await import('xlsx')
  const rows = matchingAccounts.map(({ id: _id, ...account }) => ({
    'Account Name': account.name,
    Email: account.email,
    'Phone No.': account.phone,
    Website: account.website,
    Industry: account.industry,
    'Account Status': account.status,
    Remark: account.remark,
  }))
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), 'Accounts')
  const date = new Date().toISOString().slice(0, 10)
  XLSX.writeFile(workbook, `actify_accounts_${date}.xlsx`)
  return matchingAccounts.length
}
