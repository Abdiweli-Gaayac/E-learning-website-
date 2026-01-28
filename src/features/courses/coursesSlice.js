import axios from 'axios'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchCourses = createAsyncThunk('courses/fetchCourses', async () => {
  // Load local JSON via Vite asset URL (frontend-only)
  const url = new URL('./coursesData.json', import.meta.url).href
  const res = await axios.get(url)
  return res.data
})

const coursesSlice = createSlice({
  name: 'courses',
  initialState: {
    items: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error?.message || 'Failed to load courses'
      })
  },
})

export default coursesSlice.reducer

