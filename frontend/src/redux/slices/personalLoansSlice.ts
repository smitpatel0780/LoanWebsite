import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { personalLoansAPI } from '@/lib/api'

export interface PersonalLoan {
  id?: number
  title: string
  description: string
  rate: string
  link?: string
  detailedDescription?: string
  benefits: string[]
  eligibility: string[]
  image_url?: string
}

interface PersonalLoansState {
  loans: PersonalLoan[]
  features: string[]
  loading: boolean
  error: string | null
}

const initialState: PersonalLoansState = {
  loans: [],
  features: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchPersonalLoans = createAsyncThunk(
  'personalLoans/fetchPersonalLoans',
  async () => {
    const response = await personalLoansAPI.getAll()
    return response
  }
)

export const fetchPersonalLoanFeatures = createAsyncThunk(
  'personalLoans/fetchPersonalLoanFeatures',
  async () => {
    const response = await personalLoansAPI.getFeatures()
    return response
  }
)

// Fetch all personal loan data at once
export const fetchAllPersonalLoanData = createAsyncThunk(
  'personalLoans/fetchAllPersonalLoanData',
  async () => {
    const [loans, features] = await Promise.all([
      personalLoansAPI.getAll(),
      personalLoansAPI.getFeatures(),
    ])
    return { loans, features }
  }
)

const personalLoansSlice = createSlice({
  name: 'personalLoans',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all personal loan data
      .addCase(fetchAllPersonalLoanData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllPersonalLoanData.fulfilled, (state, action) => {
        state.loading = false
        state.loans = action.payload.loans
        state.features = action.payload.features
      })
      .addCase(fetchAllPersonalLoanData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch personal loan data'
      })
      // Individual fetches
      .addCase(fetchPersonalLoans.fulfilled, (state, action) => {
        state.loans = action.payload
      })
      .addCase(fetchPersonalLoanFeatures.fulfilled, (state, action) => {
        state.features = action.payload
      })
  },
})

export default personalLoansSlice.reducer
