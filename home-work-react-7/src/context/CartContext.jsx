import {
  createContext,
  useState,
  useEffect,
  useOptimistic,
  startTransition,
} from 'react'
import { delay } from '../api/delay.js'

export const CartContext = createContext(null)

const addProductToCart = (cart, product) => {
  const cartItem = cart.find((item) => item.id === product.id)

  if (cartItem) {
    return cart.map((item) => {
      if (item.id === product.id) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })
  }

  return [...cart, { ...product, quantity: 1 }]
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('coffee-cart') || '[]')
  )

  useEffect(() => {
    localStorage.setItem('coffee-cart', JSON.stringify(cart))
  }, [cart])

  const [optimisticCart, addOptimisticProduct] = useOptimistic(
    cart,
    addProductToCart
  )

  const addToCart = async (product) => {
    addOptimisticProduct(product)

    await delay(800)

    startTransition(() => {
      setCart((currentCart) => addProductToCart(currentCart, product))
    })
  }

  const changeQuantity = (id, step) => {
    const newCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + step }
      }
      return item
    })
    setCart(newCart)
  }

  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item.id !== id)
    setCart(newCart)
  }

  const clearCart = () => {
    setCart([])
  }

  const cartCount = optimisticCart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const contextValue = {
    cart,
    cartCount,
    total,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
  }

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  )
}
