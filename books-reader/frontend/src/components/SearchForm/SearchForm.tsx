import Button from '../Button/Button'
import './SearchForm.css'

interface SearchFormProps {
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void
}

const SearchForm = ({ value, onChange, onSubmit }: SearchFormProps) => {
  return (
    <form className="search-form" role="search" onSubmit={onSubmit}>
      <label htmlFor="q" className="label">Назва, автор або ISBN</label>
      <div className="search-form__row">
        <div className="search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <input id="q" name="q" type="search" value={value} onChange={onChange} />
        </div>
        <Button type="submit" className="btn--primary">Шукати</Button>
      </div>
    </form>
  )
}

export default SearchForm
