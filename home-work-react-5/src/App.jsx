import { useState, useEffect, Suspense, useOptimistic, startTransition } from 'react'
import { Routes, Route } from 'react-router'
import { Layout } from './components/Layout/Layout.jsx'
import { Modal } from './components/Modal/Modal.jsx'
import { ControlledCheckoutForm } from './components/ControlledCheckoutForm/ControlledCheckoutForm.jsx'
import { MessageComponent } from './components/MessageComponent/MessageComponent.jsx'
import { HomePage } from './pages/HomePage/HomePage.jsx'
import { StoryPage } from './pages/StoryPage/StoryPage.jsx'
import { MenuPage } from './pages/MenuPage/MenuPage.jsx'
import { SpacePage } from './pages/SpacePage/SpacePage.jsx'
import { EventsPage } from './pages/EventsPage/EventsPage.jsx'
import { NewsPage } from './pages/NewsPage/NewsPage.jsx'
import { NewsDetailPage } from './pages/NewsDetailPage/NewsDetailPage.jsx'
import { CartPage } from './pages/CartPage/CartPage.jsx'
import { ProductPage } from './pages/ProductPage/ProductPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage.jsx'
import { fetchMessage } from './api/fetchMessage.js'
import { delay } from './api/delay.js'

const API_URL = '/products.json'

const messagePromise = fetchMessage().catch(() => {
  return 'No special offer today. Come back tomorrow!'
})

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

function App() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('coffee-cart') || '[]')
  )

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Could not load the menu')
        }

        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  useEffect(() => {
    localStorage.setItem('coffee-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (!message) {
      return
    }

    const timerId = setTimeout(() => {
      setMessage('')
    }, 3000)

    return () => {
      clearTimeout(timerId)
    }
  }, [message])

  const [optimisticCart, addOptimisticProduct] = useOptimistic(
    cart,
    addProductToCart
  )

  const handleAddToCart = async (product) => {
    addOptimisticProduct(product)

    await delay(800)

    startTransition(() => {
      setCart((currentCart) => addProductToCart(currentCart, product))
    })
  }

  const handleChangeQuantity = (id, step) => {
    const newCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + step }
      }
      return item
    })
    setCart(newCart)
  }

  const handleRemove = (id) => {
    const newCart = cart.filter((item) => item.id !== id)
    setCart(newCart)
  }

  const handleClearCart = () => {
    setCart([])
  }

  const handleCheckout = (customer) => {
    const order = {
      id: Date.now(),
      customer: customer,
      items: cart,
      total: cartTotal,
    }

    localStorage.setItem('lastOrder', JSON.stringify(order))
    setCart([])
    setIsCheckoutOpen(false)
    setMessage(`Order №${order.id} is saved. Thank you!`)
  }

  const cartCount = optimisticCart.reduce(
    (total, item) => total + item.quantity,
    0
  )
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <>
      <Routes>
        <Route element={<Layout cartCount={cartCount} />}>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                isLoading={isLoading}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route path="/story" element={<StoryPage />} />

          <Route
            path="/menu"
            element={
              <>
                <Suspense
                  fallback={
                    <p className="message message--loading">
                      Loading today's special...
                    </p>
                  }
                >
                  <MessageComponent messagePromise={messagePromise} />
                </Suspense>

                <MenuPage
                  products={products}
                  isLoading={isLoading}
                  error={error}
                  onAddToCart={handleAddToCart}
                />
              </>
            }
          />

          <Route
            path="/menu/:id"
            element={
              <ProductPage
                products={products}
                isLoading={isLoading}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route path="/space" element={<SpacePage />} />
          <Route path="/community" element={<EventsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                total={cartTotal}
                onChangeQuantity={handleChangeQuantity}
                onRemove={handleRemove}
                onClear={handleClearCart}
                onCheckout={() => setIsCheckoutOpen(true)}
              />
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      {isCheckoutOpen && (
        <Modal onClose={() => setIsCheckoutOpen(false)}>
          <ControlledCheckoutForm
            total={cartTotal}
            onSubmit={handleCheckout}
            onCancel={() => setIsCheckoutOpen(false)}
          />
        </Modal>
      )}

      {message && <div className="toast">{message}</div>}
    </>
  )
}

export default App
