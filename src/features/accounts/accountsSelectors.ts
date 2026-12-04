import type { RootState } from '../../app/store'

export const selectAccounts = (state: RootState) => state.accounts
export const selectActiveAccounts = (state: RootState) =>
  state.accounts.filter((account) => account.status === 'Active').length
export const selectInactiveAccounts = (state: RootState) =>
  state.accounts.filter((account) => account.status === 'Inactive').length
