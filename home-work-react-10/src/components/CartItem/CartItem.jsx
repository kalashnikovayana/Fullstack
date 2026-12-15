import { useDispatch } from 'react-redux'
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../app/slices/cartSlice.js'
import { Button } from '../Button/Button.jsx'
import styles from './CartItem.module.scss'

export const CartItem = (props) => {
  const item = props.item
  const dispatch = useDispatch()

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
          onClick={() => dispatch(decreaseQuantity(item.id))}
        />
        <span>{item.quantity}</span>
        <Button
          text="+"
          isSmall
          onClick={() => dispatch(increaseQuantity(item.id))}
        />
      </div>

      <Button
        text="Remove"
        isSmall
        onClick={() => dispatch(removeFromCart(item.id))}
      />
    </div>
  )
}
