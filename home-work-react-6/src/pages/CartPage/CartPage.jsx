import { useContext } from 'react'
import { Link } from 'react-router'
import { CartContext } from '../../context/CartContext.jsx'
import { CartItem } from '../../components/CartItem/CartItem.jsx'
import { Button } from '../../components/Button/Button.jsx'
import './CartPage.css'

export const CartPage = (props) => {
  const { cart, total, clearCart } = useContext(CartContext)
  const isEmpty = cart.length === 0

  return (
    <section className="container">
      <h1 className="page-title">Your Cart</h1>

      <div className="cart">
        <div className="cart__items">
          {isEmpty && (
            <div className="cart__empty">
              <p>Your cart is empty.</p>
              <Link to="/menu" className="button">
                Go to menu
              </Link>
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

        <aside className="cart__summary">
          <h2 className="cart__summary-title">Total</h2>
          <p className="cart__total">${total.toFixed(2)}</p>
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
