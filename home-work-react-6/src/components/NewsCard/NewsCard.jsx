import { Link } from 'react-router'
import './NewsCard.css'

export const NewsCard = (props) => {
  const news = props.news
  const className = props.isRow ? 'news-card news-card--row' : 'news-card'

  return (
    <Link to={`/news/${news.id}`} className={className}>
      <div className="news-card__image image-placeholder"></div>

      <div>
        <h3 className="news-card__title">{news.title}</h3>
        <p className="meta">
          {news.readTime} • {news.date}
        </p>
      </div>
    </Link>
  )
}
