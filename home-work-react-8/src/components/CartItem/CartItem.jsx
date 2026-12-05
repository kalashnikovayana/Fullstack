import { useContext } from 'react'
import { CartContext } from '../../context/CartContext.jsx'
import { Button } from '../Button/Button.jsx'
import styles from './CartItem.module.scss'

export const CartItem = (props) => {
  const item = props.item
  const { changeQuantity, removeFromCart } = useContext(CartContext)

  return (
    <div className={styles.item}>
      <div className={styles.image}></div>

      <div className={styles.info}>
        <h3 className={styles.title}>{item.name}</h3>
        <p className={styles.price}>
          ${item.price.toFixed(2)} × {item.quantity}
        </p>
      </div>

      <div className={styles.counter}>
        <Button
          text="−"
          isSmall
          disabled={item.quantity <= 1}
          onClick={() => changeQuantity(item.id, -1)}
        />
        <span>{item.quantity}</span>
        <Button
          text="+"
          isSmall
          onClick={() => changeQuantity(item.id, 1)}
        />
      </div>

      <Button
        text="Remove"
        isSmall
        onClick={() => removeFromCart(item.id)}
      />
    </div>
  )
}
