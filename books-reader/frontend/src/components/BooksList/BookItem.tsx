import { useState } from 'react'
import { Link } from 'react-router'
import type { Book } from '../../types'
import './BookItem.css'
import Button from '../Button/Button'

const AddedIcon = () => {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

const NotAddedIcon = () => {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

interface BookItemProps {
  book: Book;
}

const BookItem = (props: BookItemProps) => {
  const { book } = props
  const [isOnShelf, setIsOnShelf] = useState(false)

  const handleToggleShelf = () => {
    setIsOnShelf(!isOnShelf)
  }

  return (
    <li>
      <article className="book-card">
        <Link
          to={`/book/${book.id}`}
          className="book-card__cover-link"
          aria-label={`Відкрити книгу ${book.title}`}
        >
          <div
            className="cover"
            style={{ '--cover-bg': book.cover.bg, '--cover-fg': book.cover.fg } as React.CSSProperties}
          >
            <span className="cover__title">{book.title}</span>
            <span className="cover__author">{book.authors.join(', ')}</span>
          </div>
        </Link>
        <div className="book-card__info">
          <Link to={`/book/${book.id}`} className="book-card__title">
            {book.title}
          </Link>
          <span className="book-card__meta">
            {book.authors.join(', ')} · {book.year}
          </span>
        </div>
        <Button
          type="button"
          aria-pressed={isOnShelf}
          icon={isOnShelf ? <AddedIcon /> : <NotAddedIcon />}
          onClick={handleToggleShelf}
        >
          {isOnShelf ? 'На полиці' : 'На полицю'}
        </Button>
      </article>
    </li>
  )
}

export default BookItem
