import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Account, AccountInput } from './accountTypes'
import { mockAccounts } from './mockAccounts'

const accountsSlice = createSlice({
  name: 'accounts',
  initialState: mockAccounts,
  reducers: {
    addAccount: (state, action: PayloadAction<Account>) => {
      state.unshift(action.payload)
    },
    updateAccount: (state, action: PayloadAction<Account>) => {
      const index = state.findIndex((account) => account.id === action.payload.id)
      if (index !== -1) state[index] = action.payload
    },
    deleteAccount: (state, action: PayloadAction<string>) =>
      state.filter((account) => account.id !== action.payload),
  },
})

export const { addAccount, updateAccount, deleteAccount } = accountsSlice.actions
export type { AccountInput }
export default accountsSlice.reducer
