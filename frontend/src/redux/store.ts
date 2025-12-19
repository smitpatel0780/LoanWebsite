import { configureStore } from '@reduxjs/toolkit'
import personalLoansReducer from './slices/personalLoansSlice'
import businessLoansReducer from './slices/businessLoansSlice'
import creditCardsReducer from './slices/creditCardsSlice'
import aboutReducer from './slices/aboutSlice'
import contactReducer from './slices/contactSlice'
import homeReducer from './slices/homeSlice'

export const store = configureStore({
  reducer: {
    personalLoans: personalLoansReducer,
    businessLoans: businessLoansReducer,
    creditCards: creditCardsReducer,
    about: aboutReducer,
    contact: contactReducer,
    home: homeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Disable for icon components
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
