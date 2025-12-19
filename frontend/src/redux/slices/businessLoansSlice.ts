import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { businessLoansAPI } from '@/lib/api'

export interface BusinessLoan {
  id?: number
  title: string
  description: string
  amount: string
  icon_name?: string
  rate: string
  link?: string
  detailedDescription?: string
  benefits: string[]
  eligibility: string[]
  image_url?: string
}

interface BusinessLoansState {
  loans: BusinessLoan[]
  features: string[]
  loading: boolean
  error: string | null
}

const initialState: BusinessLoansState = {
  loans: [],
  features: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchBusinessLoans = createAsyncThunk(
  'businessLoans/fetchBusinessLoans',
  async () => {
    const response = await businessLoansAPI.getAll()
    return response
  }
)

export const fetchBusinessLoanFeatures = createAsyncThunk(
  'businessLoans/fetchBusinessLoanFeatures',
  async () => {
    const response = await businessLoansAPI.getFeatures()
    return response
  }
)

// Fetch all business loan data at once
export const fetchAllBusinessLoanData = createAsyncThunk(
  'businessLoans/fetchAllBusinessLoanData',
  async () => {
    const [loans, features] = await Promise.all([
      businessLoansAPI.getAll(),
      businessLoansAPI.getFeatures(),
    ])
    return { loans, features }
  }
)

const businessLoansSlice = createSlice({
  name: 'businessLoans',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all business loan data
      .addCase(fetchAllBusinessLoanData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllBusinessLoanData.fulfilled, (state, action) => {
        state.loading = false
        state.loans = action.payload.loans
        state.features = action.payload.features
      })
      .addCase(fetchAllBusinessLoanData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch business loan data'
      })
      // Individual fetches
      .addCase(fetchBusinessLoans.fulfilled, (state, action) => {
        state.loans = action.payload
      })
      .addCase(fetchBusinessLoanFeatures.fulfilled, (state, action) => {
        state.features = action.payload
      })
  },
})

export default businessLoansSlice.reducer
