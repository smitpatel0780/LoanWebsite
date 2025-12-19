import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { aboutAPI } from '@/lib/api'

export interface Value {
  id?: number
  title: string
  description: string
  icon_name?: string
}

export interface TeamMember {
  id?: number
  name: string
  position: string
  description: string
}

export interface Stat {
  id?: number
  value: string
  label: string
}

interface AboutState {
  values: Value[]
  team: TeamMember[]
  stats: Stat[]
  loading: boolean
  error: string | null
}

const initialState: AboutState = {
  values: [],
  team: [],
  stats: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchValues = createAsyncThunk(
  'about/fetchValues',
  async () => {
    const response = await aboutAPI.getValues()
    return response
  }
)

export const fetchTeam = createAsyncThunk(
  'about/fetchTeam',
  async () => {
    const response = await aboutAPI.getTeam()
    return response
  }
)

export const fetchAboutStats = createAsyncThunk(
  'about/fetchAboutStats',
  async () => {
    const response = await aboutAPI.getStats()
    return response
  }
)

// Fetch all about data at once
export const fetchAllAboutData = createAsyncThunk(
  'about/fetchAllAboutData',
  async () => {
    const [values, team, stats] = await Promise.all([
      aboutAPI.getValues(),
      aboutAPI.getTeam(),
      aboutAPI.getStats(),
    ])
    return { values, team, stats }
  }
)

const aboutSlice = createSlice({
  name: 'about',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all about data
      .addCase(fetchAllAboutData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllAboutData.fulfilled, (state, action) => {
        state.loading = false
        state.values = action.payload.values
        state.team = action.payload.team
        state.stats = action.payload.stats
      })
      .addCase(fetchAllAboutData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch about data'
      })
      // Individual fetches
      .addCase(fetchValues.fulfilled, (state, action) => {
        state.values = action.payload
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.team = action.payload
      })
      .addCase(fetchAboutStats.fulfilled, (state, action) => {
        state.stats = action.payload
      })
  },
})

export default aboutSlice.reducer
