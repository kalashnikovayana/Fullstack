import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { addToCartWithDelay } from '../../app/slices/cartSlice.js'
import { SubmitButton } from '../SubmitButton/SubmitButton.jsx'
import styles from './ProductCard.module.scss'

export const ProductCard = (props) => {
  const product = props.info
  const dispatch = useDispatch()

  const handleAddToCart = async () => {
    await dispatch(addToCartWithDelay(product))
  }

  return (
    <div>
      <Link to={`/menu/${product.id}`} className={styles.link}>
        <div className={styles.image}>
          {product.isDiscount && <div className={styles.badge}>Sale</div>}
          {product.isOutOfStock && (
            <div className={`${styles.badge} ${styles.badgeDark}`}>Out of stock</div>
          )}
        </div>

        <h3 className={styles.title}>{product.name}</h3>
      </Link>
      <p className={styles.description}>Only at Cafe and Delivery</p>

      <div className={styles.prices}>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        {product.isDiscount ? (
          <p className={styles.oldPrice}>${product.oldPrice.toFixed(2)}</p>
        ) : null}
      </div>

      {product.isDiscount ? (
        <p className={styles.promo}>Get 20% Off in App</p>
      ) : null}

      <form className={styles.button} action={handleAddToCart}>
        <SubmitButton
          text={product.isOutOfStock ? 'Sold out' : 'Add to cart'}
          pendingText="Adding..."
          isDark
          isSmall
          disabled={product.isOutOfStock}
        />
      </form>
    </div>
  )
}
