import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { homeAPI } from '@/lib/api'

export interface LoanCategory {
  id?: number
  title: string
  description: string
  features: string[]
  amount: string
  icon_name?: string
  color?: string
  bgColor?: string
  link?: string
  interest?: string
  tenure?: string
}

export interface WhyChooseUsFeature {
  id?: number
  title: string
  description: string
  icon_name?: string
  color?: string
  bgColor?: string
}

export interface Stat {
  id?: number
  end: number
  suffix?: string
  prefix?: string
  decimals?: number
  label: string
}

interface HomeState {
  loanCategories: LoanCategory[]
  whyChooseUsFeatures: WhyChooseUsFeature[]
  stats: Stat[]
  loading: boolean
  error: string | null
}

const initialState: HomeState = {
  loanCategories: [],
  whyChooseUsFeatures: [],
  stats: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchLoanCategories = createAsyncThunk(
  'home/fetchLoanCategories',
  async () => {
    const response = await homeAPI.getLoanCategories()
    return response
  }
)

export const fetchWhyChooseUs = createAsyncThunk(
  'home/fetchWhyChooseUs',
  async () => {
    const response = await homeAPI.getWhyChooseUs()
    return response
  }
)

export const fetchStats = createAsyncThunk(
  'home/fetchStats',
  async () => {
    const response = await homeAPI.getStats()
    return response
  }
)

// Fetch all home data at once
export const fetchAllHomeData = createAsyncThunk(
  'home/fetchAllHomeData',
  async () => {
    const [categories, features, statistics] = await Promise.all([
      homeAPI.getLoanCategories(),
      homeAPI.getWhyChooseUs(),
      homeAPI.getStats(),
    ])
    return { categories, features, statistics }
  }
)

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all home data
      .addCase(fetchAllHomeData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllHomeData.fulfilled, (state, action) => {
        state.loading = false
        state.loanCategories = action.payload.categories
        state.whyChooseUsFeatures = action.payload.features
        state.stats = action.payload.statistics
      })
      .addCase(fetchAllHomeData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch home data'
      })
      // Individual fetches
      .addCase(fetchLoanCategories.fulfilled, (state, action) => {
        state.loanCategories = action.payload
      })
      .addCase(fetchWhyChooseUs.fulfilled, (state, action) => {
        state.whyChooseUsFeatures = action.payload
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload
      })
  },
})

export default homeSlice.reducer
