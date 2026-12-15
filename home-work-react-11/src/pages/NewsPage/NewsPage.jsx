import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import { NewsCard } from '../../components/NewsCard/NewsCard.jsx'
import { Loader } from '../../components/Loader/Loader.jsx'
import styles from './NewsPage.module.scss'

export const NewsPage = () => {
  const news = useSelector((state) => state.news.items)
  const isLoading = useSelector((state) => state.news.isLoading)
  const error = useSelector((state) => state.news.error)

  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return <p className="container info">Error: {error}</p>
  }

  if (news.length === 0) {
    return null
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
