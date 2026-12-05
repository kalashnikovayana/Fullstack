import { useContext } from 'react'
import { Link } from 'react-router'
import { CartContext } from '../../context/CartContext.jsx'
import { SubmitButton } from '../SubmitButton/SubmitButton.jsx'
import './ProductCard.css'

export const ProductCard = (props) => {
  const product = props.info
  const { addToCart } = useContext(CartContext)

  return (
    <div className="card">
      <Link to={`/menu/${product.id}`} className="card__link">
        <div className="card__image">
          {product.isDiscount && <div className="card__badge">Sale</div>}
          {product.isOutOfStock && (
            <div className="card__badge card__badge--dark">Out of stock</div>
          )}
        </div>

        <h3 className="card__title">{product.name}</h3>
      </Link>
      <p className="card__description">Only at Cafe and Delivery</p>

      <div className="card__prices">
        <p className="card__price">${product.price.toFixed(2)}</p>
        {product.isDiscount ? (
          <p className="card__old-price">${product.oldPrice.toFixed(2)}</p>
        ) : null}
      </div>

      {product.isDiscount ? (
        <p className="card__promo">Get 20% Off in App</p>
      ) : null}

      <form className="card__button" action={() => addToCart(product)}>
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
