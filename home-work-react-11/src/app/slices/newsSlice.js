import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchNews = createAsyncThunk(
  'news/fetchNews',
  async () => {
    const response = await fetch('/news.json')

    if (!response.ok) {
      throw new Error('Could not load the news')
    }

    const data = await response.json()
    return data
  }
)

const initialState = {
  items: [],
  isLoading: true,
  error: null,
}

const newsSlice = createSlice({
  name: 'news',
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export default newsSlice.reducer
