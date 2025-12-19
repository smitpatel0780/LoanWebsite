import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { creditCardsAPI } from '@/lib/api'

export interface CreditCard {
  id?: number
  name: string
  type: string
  cashback: string
  annualFee: string
  benefits: string[]
  color?: string
  link?: string
}

interface CreditCardsState {
  cards: CreditCard[]
  features: string[]
  loading: boolean
  error: string | null
}

const initialState: CreditCardsState = {
  cards: [],
  features: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchCreditCards = createAsyncThunk(
  'creditCards/fetchCreditCards',
  async () => {
    const response = await creditCardsAPI.getAll()
    return response
  }
)

export const fetchCreditCardFeatures = createAsyncThunk(
  'creditCards/fetchCreditCardFeatures',
  async () => {
    const response = await creditCardsAPI.getFeatures()
    return response
  }
)

// Fetch all credit card data at once
export const fetchAllCreditCardData = createAsyncThunk(
  'creditCards/fetchAllCreditCardData',
  async () => {
    const [cards, features] = await Promise.all([
      creditCardsAPI.getAll(),
      creditCardsAPI.getFeatures(),
    ])
    return { cards, features }
  }
)

const creditCardsSlice = createSlice({
  name: 'creditCards',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all credit card data
      .addCase(fetchAllCreditCardData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllCreditCardData.fulfilled, (state, action) => {
        state.loading = false
        state.cards = action.payload.cards
        state.features = action.payload.features
      })
      .addCase(fetchAllCreditCardData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch credit card data'
      })
      // Individual fetches
      .addCase(fetchCreditCards.fulfilled, (state, action) => {
        state.cards = action.payload
      })
      .addCase(fetchCreditCardFeatures.fulfilled, (state, action) => {
        state.features = action.payload
      })
  },
})

export default creditCardsSlice.reducer
