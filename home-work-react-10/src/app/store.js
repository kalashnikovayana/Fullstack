import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slices/cartSlice.js'
import productsReducer from './slices/productsSlice.js'
import newsReducer from './slices/newsSlice.js'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    news: newsReducer,
  },
})
