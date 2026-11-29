import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import { NewsCard } from '../../components/NewsCard/NewsCard.jsx'
import './HomePage.css'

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
        <h1 className="home__title">Choose Your Coffee & Space</h1>
        <div className="home__hero image-placeholder"></div>

        <div className="home__about">
          <p className="text home__about-text">
            IMAJI Coffee has been serving 20,000+ cups of coffee and providing
            a comfortable place for our customers to work since 2010.
          </p>

          <ul className="home__stats">
            {stats.map((item) => {
              return (
                <li key={item.text}>
                  <p className="home__stat-number">{item.number}</p>
                  <p className="meta">{item.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="home__space">
        <div className="container">
          <h2 className="section-title home__space-title">
            We Provide Your Space For Your Work or Mini event With Your
            Favorite coffee.
          </h2>

          <div className="home__columns">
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

          <div className="home__gallery">
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
            <div className="image-placeholder"></div>
          </div>

          <Link to="/story" className="button">
            Read Our Story
          </Link>
        </div>
      </section>

      <section className="container">
        <div className="home__heading">
          <h2 className="section-title">Find Your Favorite Menu</h2>
          <Link to="/menu" className="button button--brown">
            Explore Other Menu
          </Link>
        </div>

        {props.isLoading ? (
          <p className="info">Loading...</p>
        ) : (
          <div className="home__products">
            {favoriteProducts.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  info={product}
                  onAddToCart={props.onAddToCart}
                />
              )
            })}
          </div>
        )}
      </section>

      <section className="home__news">
        <div className="container">
          <h2 className="section-title home__center">Our News</h2>
          <p className="text home__center">
            Get the latest updates and deeper coffee experience from IMAJI Coffee
          </p>

          <div className="home__news-list">
            {news.slice(0, 3).map((item) => {
              return <NewsCard key={item.id} news={item} />
            })}
          </div>

          <div className="home__center">
            <Link to="/news" className="button">
              Read All News
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
