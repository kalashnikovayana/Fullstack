import { useEffect, useContext } from 'react'
import { Link, useParams } from 'react-router'
import { SubmitButton } from '../../components/SubmitButton/SubmitButton.jsx'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import { CartContext } from '../../context/CartContext.jsx'
import './ProductPage.css'

const categoryNames = {
  hot: 'Hot drinks',
  cold: 'Cold drinks',
  desserts: 'Desserts',
}

export const ProductPage = (props) => {
  const { id } = useParams()
  const { addToCart } = useContext(CartContext)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (props.isLoading) {
    return <p className="container info">Loading...</p>
  }

  const product = props.products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <section className="container">
        <h1 className="page-title">Product not found</h1>
        <Link to="/menu" className="button">
          Back to menu
        </Link>
      </section>
    )
  }

  const otherProducts = props.products
    .filter((item) => item.id !== product.id)
    .slice(0, 4)

  return (
    <>
      <section className="container product">
        <Link to="/menu" className="product__back">
          ← Back to menu
        </Link>

        <div className="product__content">
          <div className="product__image">
            {product.isDiscount && <div className="product__badge">Sale</div>}
            {product.isOutOfStock && (
              <div className="product__badge product__badge--dark">Out of stock</div>
            )}
          </div>

          <div className="product__info">
            <h1 className="product__title">{product.name}</h1>
            <p className="product__category">
              {categoryNames[product.category]}
            </p>

            <div className="product__prices">
              <p className="product__price">${product.price.toFixed(2)}</p>
              {product.isDiscount ? (
                <p className="product__old-price">
                  ${product.oldPrice.toFixed(2)}
                </p>
              ) : null}
            </div>

            <p className="product__description">
              Only at Cafe and Delivery. Freshly made by our baristas.
            </p>

            <form action={() => addToCart(product)}>
              <SubmitButton
                text={product.isOutOfStock ? 'Sold out' : 'Add to cart'}
                pendingText="Adding..."
                isDark
                disabled={product.isOutOfStock}
              />
            </form>
          </div>
        </div>
      </section>

      <section className="product__more">
        <div className="container">
          <h2 className="section-title">You May Also Like</h2>

          <div className="product__more-list">
            {otherProducts.map((item) => {
              return (
                <ProductCard
                  key={item.id}
                  info={item}
                />
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
