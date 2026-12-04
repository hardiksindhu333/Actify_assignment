import { configureStore } from '@reduxjs/toolkit'
import accountsReducer from '../features/accounts/accountsSlice'

export const store = configureStore({
  reducer: { accounts: accountsReducer },
})

export const makeStore = () => configureStore({ reducer: { accounts: accountsReducer } })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
