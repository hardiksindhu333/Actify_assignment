import { describe, expect, it, vi } from 'vitest'
import { mockAccounts } from '../features/accounts/mockAccounts'
import { filterAccounts } from './accountSearch'

vi.mock('xlsx', () => ({
  utils: {
    book_new: () => ({}),
    json_to_sheet: vi.fn((rows: unknown[]) => ({ rows })),
    book_append_sheet: vi.fn(),
  },
  writeFile: vi.fn(),
}))

describe('account filtering and export', () => {
  it('searches all records case-insensitively across account fields', () => {
    const matches = filterAccounts(mockAccounts, 'TERRANOVA')
    expect(matches).toHaveLength(1)
    expect(matches[0]?.name).toBe('TerraNova Energy')
  })

  it('exports every filtered match rather than the visible page', async () => {
    const XLSX = await import('xlsx')
    const { exportAccountsToExcel } = await import('./exportExcel')
    const exportedCount = await exportAccountsToExcel(mockAccounts, 'active')

    expect(exportedCount).toBeGreaterThan(10)
    expect(XLSX.writeFile).toHaveBeenCalledOnce()
    const sheet = vi.mocked(XLSX.utils.json_to_sheet).mock.calls[0]?.[0]
    expect(sheet).toHaveLength(exportedCount)
  })
})
