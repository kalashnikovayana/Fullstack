import { Link } from 'react-router'
import './NotFoundPage.css'

export const NotFoundPage = () => {
  return (
    <section className="container not-found">
      <h1 className="not-found__code">404</h1>
      <p className="not-found__text">Oops! This page does not exist.</p>
      <Link to="/" className="button">
        Back to home
      </Link>
    </section>
  )
}
