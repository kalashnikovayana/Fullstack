import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { NewsCard } from '../../components/NewsCard/NewsCard.jsx'
import { Button } from '../../components/Button/Button.jsx'
import styles from './NewsDetailPage.module.scss'

export const NewsDetailPage = () => {
  const { id } = useParams()

  const [allNews, setAllNews] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/news.json')
        const data = await response.json()
        setAllNews(data)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNews()
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (isLoading) {
    return <p className="container info">Loading...</p>
  }

  const news = allNews.find((item) => item.id === Number(id))

  if (!news) {
    return (
      <section className="container">
        <h1 className="page-title">News not found</h1>
        <Button to="/news" text="Back to news" />
      </section>
    )
  }

  const otherNews = allNews.filter((item) => item.id !== news.id).slice(0, 3)

  return (
    <>
      <article className={`container ${styles.article}`}>
        <Link to="/news" className={styles.back}>
          ← Back to news
        </Link>

        <h1 className={styles.title}>{news.title}</h1>
        <p className={`meta ${styles.date}`}>{news.date}</p>

        <div className={`${styles.image} image-placeholder`}></div>

        {news.text.map((paragraph) => {
          return (
            <p key={paragraph} className="text">
              {paragraph}
            </p>
          )
        })}
      </article>

      <section className={styles.other}>
        <div className="container">
          <h2 className="section-title">Other News</h2>

          <div className={styles.otherList}>
            {otherNews.map((item) => {
              return <NewsCard key={item.id} news={item} />
            })}
          </div>
        </div>
      </section>
    </>
  )
}
