import { useState, useEffect, Suspense } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route } from 'react-router'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { Layout } from './components/Layout/Layout.jsx'
import { CheckoutForm } from './components/CheckoutForm/CheckoutForm.jsx'
import { MessageComponent, MessageLoading } from './components/MessageComponent/MessageComponent.jsx'
import { HomePage } from './pages/HomePage/HomePage.jsx'
import { StoryPage } from './pages/StoryPage/StoryPage.jsx'
import { MenuPage } from './pages/MenuPage/MenuPage.jsx'
import { SpacePage } from './pages/SpacePage/SpacePage.jsx'
import { EventsPage } from './pages/EventsPage/EventsPage.jsx'
import { NewsPage } from './pages/NewsPage/NewsPage.jsx'
import { NewsDetailPage } from './pages/NewsDetailPage/NewsDetailPage.jsx'
import { CartPage } from './pages/CartPage/CartPage.jsx'
import { ProductPage } from './pages/ProductPage/ProductPage.jsx'
import { JoinPage } from './pages/JoinPage/JoinPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage.jsx'
import { fetchMessage } from './api/fetchMessage.js'
import { fetchProducts } from './app/slices/productsSlice.js'
import { fetchNews } from './app/slices/newsSlice.js'
import { clearCart } from './app/slices/cartSlice.js'

const messagePromise = fetchMessage().catch(() => {
  return 'No special offer today. Come back tomorrow!'
})

function App() {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart.items)

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const [message, setMessage] = useState('')

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchNews())
  }, [dispatch])

  useEffect(() => {
    localStorage.setItem('coffee-cart', JSON.stringify(cart))
  }, [cart])

  const handleCheckout = (customer) => {
    const order = {
      id: Date.now(),
      customer: customer,
      items: cart,
      total: total,
    }

    localStorage.setItem('lastOrder', JSON.stringify(order))
    dispatch(clearCart())
    setIsCheckoutOpen(false)
    setMessage(`Order №${order.id} is saved. Thank you!`)
  }

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route path="/story" element={<StoryPage />} />

          <Route
            path="/menu"
            element={
              <>
                <Suspense fallback={<MessageLoading />}>
                  <MessageComponent messagePromise={messagePromise} />
                </Suspense>

                <MenuPage />
              </>
            }
          />

          <Route
            path="/menu/:id"
            element={
              <ProductPage />
            }
          />

          <Route path="/space" element={<SpacePage />} />
          <Route path="/community" element={<EventsPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />

          <Route
            path="/cart"
            element={<CartPage onCheckout={() => setIsCheckoutOpen(true)} />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      <Dialog
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogContent>
          <CheckoutForm
            total={total}
            onSubmit={handleCheckout}
            onCancel={() => setIsCheckoutOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <Snackbar
        open={message !== ''}
        autoHideDuration={3000}
        onClose={() => setMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setMessage('')}>
          {message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default App
