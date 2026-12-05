import { useState, useEffect, useContext, Suspense } from 'react'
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
import { CartContext } from './context/CartContext.jsx'

const API_URL = '/products.json'

const messagePromise = fetchMessage().catch(() => {
  return 'No special offer today. Come back tomorrow!'
})

function App() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const { cart, total, clearCart } = useContext(CartContext)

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

  const handleCheckout = (customer) => {
    const order = {
      id: Date.now(),
      customer: customer,
      items: cart,
      total: total,
    }

    localStorage.setItem('lastOrder', JSON.stringify(order))
    clearCart()
    setIsCheckoutOpen(false)
    setMessage(`Order №${order.id} is saved. Thank you!`)
  }

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                isLoading={isLoading}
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
              />
            }
          />

          <Route path="/space" element={<SpacePage />} />
          <Route path="/community" element={<EventsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          <Route
            path="/cart"
            element={<CartPage onCheckout={() => setIsCheckoutOpen(true)} />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      {isCheckoutOpen && (
        <Modal onClose={() => setIsCheckoutOpen(false)}>
          <ControlledCheckoutForm
            total={total}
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
