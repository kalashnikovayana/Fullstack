import { useEffect, useState } from 'react'
import BookList from '../../components/BooksList/BookList'
import type { Book } from '../../types'
import { categories } from '../../constants'
import SearchForm from '../../components/SearchForm/SearchForm'
import './Main.css'
import ChipsList from '../../components/ChipsList/ChipsList'

const Main = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [books, setBooks] = useState<Book[]>([])

  const handleChangeSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value)
  }

  const handleSubmitForm = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log('Search:', search)
  }

  const handleChangeCategory = (category: string) => {
    setCategory(category)
  }

  useEffect(() => {
    const getBooks = async () => {
      try {
        const url = new URL('https://6aef0aa7b9925b27ce169829.mockapi.io/products')
        if (search) {
          url.searchParams.set('search', search)
        }

        const response = await fetch(url)

        if (response.status === 404) {
          setBooks([])
          return
        }
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }

        const data = await response.json()
        setBooks(data)
      } catch (error) {
        console.error('Error fetching books:', error)
      }
    }
    getBooks()
  }, [search])

  const filteredBooks = category === 'all'
    ? books
    : books.filter((book) => book.genre === category)

  const categoryLabel = categories.find((item) => item.value === category)?.label

  return (
  <main>
    <section className="container hero">
      <h1 className="hero__title">Знайдіть наступну книгу</h1>
      <p className="hero__lead">Шукайте серед мільйонів видань з Open Library і додавайте їх на свою полицю.</p>
      <SearchForm value={search} onChange={handleChangeSearch} onSubmit={handleSubmitForm} />
      <ChipsList category={category} onChange={handleChangeCategory} />
    </section>

    <section className="container results">
      <div className="results__head">
        <h2 className="results__title">
          {search ? `Результати для «${search}»` : 'Усі книги'}
          {categoryLabel && ` · ${categoryLabel}`}
        </h2>
        <p className="results__meta">Знайдено {filteredBooks.length} видань · джерело: Open Library</p>
      </div>
      <BookList books={filteredBooks} />
    </section>
  </main>
  )
}

export default Main