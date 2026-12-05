import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { NewsCard } from '../../components/NewsCard/NewsCard.jsx'
import styles from './NewsPage.module.scss'

export const NewsPage = () => {
  const [news, setNews] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/news.json')

        if (!response.ok) {
          throw new Error('Could not load the news')
        }

        const data = await response.json()
        setNews(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNews()
  }, [])

  if (isLoading) {
    return <p className="container info">Loading...</p>
  }

  if (error) {
    return <p className="container info">Error: {error}</p>
  }

  const mainNews = news[0]
  const otherNews = news.slice(1)

  return (
    <section className="container">
      <h1 className={`page-title ${styles.center}`}>Our News</h1>
      <p className={`text ${styles.center}`}>
        Get the latest updates and deeper coffee experience from IMAJI Coffee
      </p>

      <Link to={`/news/${mainNews.id}`} className={styles.main}>
        <div className={`${styles.mainImage} image-placeholder`}></div>
        <h2 className={styles.mainTitle}>{mainNews.title}</h2>
        <p className="meta">
          {mainNews.readTime} • {mainNews.date}
        </p>
      </Link>

      <div>
        {otherNews.map((item) => {
          return <NewsCard key={item.id} news={item} isRow />
        })}
      </div>
    </section>
  )
}
