import { useContext } from 'react'
import { CartContext } from '../../context/CartContext.jsx'
import { CartItem } from '../../components/CartItem/CartItem.jsx'
import { Button } from '../../components/Button/Button.jsx'
import styles from './CartPage.module.scss'

export const CartPage = (props) => {
  const { cart, total, clearCart } = useContext(CartContext)
  const isEmpty = cart.length === 0

  return (
    <section className="container">
      <h1 className="page-title">Your Cart</h1>

      <div className={styles.cart}>
        <div className={styles.items}>
          {isEmpty && (
            <div className={styles.empty}>
              <p>Your cart is empty.</p>
              <Button to="/menu" text="Go to menu" />
            </div>
          )}

          {cart.map((item) => {
            return (
              <CartItem
                key={item.id}
                item={item}
              />
            )
          })}
        </div>

        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Total</h2>
          <p className={styles.total}>${total.toFixed(2)}</p>
          <Button
            text="Checkout"
            isDark
            disabled={isEmpty}
            onClick={props.onCheckout}
          />
          <Button
            text="Clear cart"
            disabled={isEmpty}
            onClick={clearCart}
          />
        </aside>
      </div>
    </section>
  )
}
