import { useEffect, useContext } from 'react'
import { Link, useParams } from 'react-router'
import { SubmitButton } from '../../components/SubmitButton/SubmitButton.jsx'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import { CartContext } from '../../context/CartContext.jsx'
import { Button } from '../../components/Button/Button.jsx'
import styles from './ProductPage.module.scss'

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
        <Button to="/menu" text="Back to menu" />
      </section>
    )
  }

  const otherProducts = props.products
    .filter((item) => item.id !== product.id)
    .slice(0, 4)

  return (
    <>
      <section className="container">
        <Link to="/menu" className={styles.back}>
          ← Back to menu
        </Link>

        <div className={styles.content}>
          <div className={styles.image}>
            {product.isDiscount && <div className={styles.badge}>Sale</div>}
            {product.isOutOfStock && (
              <div className={`${styles.badge} ${styles.badgeDark}`}>Out of stock</div>
            )}
          </div>

          <div>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.category}>
              {categoryNames[product.category]}
            </p>

            <div className={styles.prices}>
              <p className={styles.price}>${product.price.toFixed(2)}</p>
              {product.isDiscount ? (
                <p className={styles.oldPrice}>
                  ${product.oldPrice.toFixed(2)}
                </p>
              ) : null}
            </div>

            <p className={styles.description}>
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

      <section className={styles.more}>
        <div className="container">
          <h2 className="section-title">You May Also Like</h2>

          <div className={styles.moreList}>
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
