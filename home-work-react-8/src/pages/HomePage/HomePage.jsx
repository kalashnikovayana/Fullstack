import { useState, useEffect } from 'react'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import { NewsCard } from '../../components/NewsCard/NewsCard.jsx'
import { Button } from '../../components/Button/Button.jsx'
import styles from './HomePage.module.scss'

const stats = [
  { number: '32+', text: 'Variant Menu' },
  { number: '8', text: 'Comfy Space' },
  { number: '500+', text: 'Community Members' },
]

export const HomePage = (props) => {
  const [news, setNews] = useState([])

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/news.json')
        const data = await response.json()
        setNews(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchNews()
  }, [])

  const favoriteProducts = props.products.filter((product) => product.isDiscount)

  return (
    <>
      <section className="container">
        <h1 className={styles.title}>Choose Your Coffee & Space</h1>
        <div className={`${styles.hero} image-placeholder`}></div>

        <div className={styles.about}>
          <p className={`text ${styles.aboutText}`}>
            IMAJI Coffee has been serving 20,000+ cups of coffee and providing
            a comfortable place for our customers to work since 2010.
          </p>

          <ul className={styles.stats}>
            {stats.map((item) => {
              return (
                <li key={item.text}>
                  <p className={styles.statNumber}>{item.number}</p>
                  <p className="meta">{item.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className={styles.space}>
        <div className="container">
          <h2 className={`section-title ${styles.spaceTitle}`}>
            We Provide Your Space For Your Work or Mini event With Your
            Favorite coffee.
          </h2>

          <div className={styles.columns}>
            <p className="text">
              Our story begins in 2010 with a simple idea from our founder that
              the most comfortable place to work is anywhere, because ideas are
              not limited by space and time.
            </p>
            <p className="text">
              All the best local coffee bean varieties from throughout Indonesia
              are available with us, processed and roasted to perfection.
            </p>
          </div>

          <div className={styles.gallery}>
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
          </div>

          <Button to="/story" text="Read Our Story" />
        </div>
      </section>

      <section className="container">
        <div className={styles.heading}>
          <h2 className="section-title">Find Your Favorite Menu</h2>
          <Button to="/menu" text="Explore Other Menu" isBrown />
        </div>

        {props.isLoading ? (
          <p className="info">Loading...</p>
        ) : (
          <div className={styles.products}>
            {favoriteProducts.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  info={product}
                />
              )
            })}
          </div>
        )}
      </section>

      <section className={styles.news}>
        <div className="container">
          <h2 className={`section-title ${styles.center}`}>Our News</h2>
          <p className={`text ${styles.center}`}>
            Get the latest updates and deeper coffee experience from IMAJI Coffee
          </p>

          <div className={styles.newsList}>
            {news.slice(0, 3).map((item) => {
              return <NewsCard key={item.id} news={item} />
            })}
          </div>

          <div className={styles.center}>
            <Button to="/news" text="Read All News" />
          </div>
        </div>
      </section>
    </>
  )
}
