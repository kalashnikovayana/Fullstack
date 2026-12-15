import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { delay } from '../../api/delay.js'

export const addToCartWithDelay = createAsyncThunk(
  'cart/addToCartWithDelay',
  async (product) => {
    await delay(800)
    return product
  }
)

const initialState = {
  items: JSON.parse(localStorage.getItem('coffee-cart') || '[]'),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: initialState,
  reducers: {
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload)
      item.quantity = item.quantity + 1
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload)
      item.quantity = item.quantity - 1
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addToCartWithDelay.fulfilled, (state, action) => {
      const product = action.payload
      const cartItem = state.items.find((item) => item.id === product.id)

      if (cartItem) {
        cartItem.quantity = cartItem.quantity + 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
    })
  },
})

export const { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } =
  cartSlice.actions

export default cartSlice.reducer
