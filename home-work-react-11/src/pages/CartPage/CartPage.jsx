import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router'
import List from '@mui/material/List'
import Button from '@mui/material/Button'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { clearCart } from '../../app/slices/cartSlice.js'
import { CartItem } from '../../components/CartItem/CartItem.jsx'
import styles from './CartPage.module.scss'

export const CartPage = (props) => {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart.items)

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const isEmpty = cart.length === 0

  return (
    <section className="container">
      <h1 className="page-title">Your Cart</h1>

      <div className={styles.cart}>
        <div className={styles.items}>
          {isEmpty && (
            <div className={styles.empty}>
              <p>Your cart is empty.</p>
              <Button component={Link} to="/menu" variant="outlined" color="inherit">
                Go to menu
              </Button>
            </div>
          )}

          <List>
            {cart.map((item) => {
              return <CartItem key={item.id} item={item} />
            })}
          </List>
        </div>

        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Total</h2>
          <p className={styles.total}>${total.toFixed(2)}</p>
          <Button
            variant="contained"
            size="large"
            startIcon={<ShoppingBagOutlinedIcon />}
            disabled={isEmpty}
            onClick={props.onCheckout}
          >
            Checkout
          </Button>
          <Button
            variant="outlined"
            color="inherit"
            disabled={isEmpty}
            onClick={() => dispatch(clearCart())}
          >
            Clear cart
          </Button>
        </aside>
      </div>
    </section>
  )
}
