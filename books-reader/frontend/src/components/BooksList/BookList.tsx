import type { Book } from '../../types'
import BookItem from './BookItem'
import './BookList.css'

interface BookListProps {
  books: Book[]
}

const BookList = ({ books }: BookListProps) => {
  return (
    <ul className="book-grid">
      {books.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </ul>
  )
}

export default BookList
