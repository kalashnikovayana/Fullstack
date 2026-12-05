import { Link } from 'react-router'
import styles from './NewsCard.module.scss'

export const NewsCard = (props) => {
  const news = props.news
  const className = props.isRow ? `${styles.card} ${styles.row}` : styles.card

  return (
    <Link to={`/news/${news.id}`} className={className}>
      <div className={`${styles.image} image-placeholder`}></div>

      <div>
        <h3 className={styles.title}>{news.title}</h3>
        <p className="meta">
          {news.readTime} • {news.date}
        </p>
      </div>
    </Link>
  )
}
