import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { contactAPI } from '@/lib/api'

export interface ContactInfo {
  id?: number
  title: string
  details: string[]
  icon_name?: string
  color?: string
  bgColor?: string
}

export interface Branch {
  id?: number
  city: string
  address: string
  phone: string
}

export interface FAQ {
  id?: number
  question: string
  answer: string
}

interface ContactState {
  contactInfo: ContactInfo[]
  branches: Branch[]
  faqs: FAQ[]
  loading: boolean
  error: string | null
}

const initialState: ContactState = {
  contactInfo: [],
  branches: [],
  faqs: [],
  loading: false,
  error: null,
}

// Async thunks to fetch data from backend
export const fetchContactInfo = createAsyncThunk(
  'contact/fetchContactInfo',
  async () => {
    const response = await contactAPI.getInfo()
    return response
  }
)

export const fetchBranches = createAsyncThunk(
  'contact/fetchBranches',
  async () => {
    const response = await contactAPI.getBranches()
    return response
  }
)

export const fetchFAQs = createAsyncThunk(
  'contact/fetchFAQs',
  async () => {
    const response = await contactAPI.getFAQs()
    return response
  }
)

// Fetch all contact data at once
export const fetchAllContactData = createAsyncThunk(
  'contact/fetchAllContactData',
  async () => {
    const [info, branches, faqs] = await Promise.all([
      contactAPI.getInfo(),
      contactAPI.getBranches(),
      contactAPI.getFAQs(),
    ])
    return { info, branches, faqs }
  }
)

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all contact data
      .addCase(fetchAllContactData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllContactData.fulfilled, (state, action) => {
        state.loading = false
        state.contactInfo = action.payload.info
        state.branches = action.payload.branches
        state.faqs = action.payload.faqs
      })
      .addCase(fetchAllContactData.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch contact data'
      })
      // Individual fetches
      .addCase(fetchContactInfo.fulfilled, (state, action) => {
        state.contactInfo = action.payload
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.branches = action.payload
      })
      .addCase(fetchFAQs.fulfilled, (state, action) => {
        state.faqs = action.payload
      })
  },
})

export default contactSlice.reducer
