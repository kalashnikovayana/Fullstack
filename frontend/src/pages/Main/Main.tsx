import Button from '../../components/Button/Button'
import './Main.css'

function Main() {
  return (
  <main>
    <section className="container hero">
      <h1 className="hero__title">Знайдіть наступну книгу</h1>
      <p className="hero__lead">Шукайте серед мільйонів видань з Open Library і додавайте їх на свою полицю.</p>
      <form className="search-form" role="search" data-demo-form>
        <label htmlFor="q" className="label">Назва, автор або ISBN</label>
        <div className="search-form__row">
          <div className="search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            <input id="q" name="q" type="search" defaultValue="Жадан" />
          </div>
          <Button type="submit" className="btn--primary">Шукати</Button>
        </div>
      </form>
      <div className="chips" role="group" aria-label="Жанр" data-single-select>
        <button type="button" className="chip" aria-pressed="true">Усі</button>
        <button type="button" className="chip" aria-pressed="false">Художня</button>
        <button type="button" className="chip" aria-pressed="false">Нон-фікшн</button>
        <button type="button" className="chip" aria-pressed="false">Програмування</button>
        <button type="button" className="chip" aria-pressed="false">Поезія</button>
      </div>
    </section>

    <section className="container results">
      <div className="results__head">
        <h2 className="results__title">Результати для «Жадан»</h2>
        <p className="results__meta">Знайдено 6 видань · джерело: Open Library</p>
      </div>
      <div className="book-grid">
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Інтернат">
            <div className="cover" style={{ '--cover-bg': '#2E4A62', '--cover-fg': '#FFFFFF' } as React.CSSProperties}>
              <span className="cover__title">Інтернат</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Інтернат</a>
            <span className="book-card__meta">Сергій Жадан · 2017</span>
          </div>
          <Button type="button" aria-pressed="true" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Ворошиловград">
            <div className="cover" style={{ '--cover-bg': '#8C3B2E', '--cover-fg': '#FFFFFF' } as React.CSSProperties}>
              <span className="cover__title">Ворошиловград</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Ворошиловград</a>
            <span className="book-card__meta">Сергій Жадан · 2010</span>
          </div>
          <Button type="button" aria-pressed="false" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Месопотамія">
            <div className="cover" style={{ '--cover-bg': '#3F5E3A', '--cover-fg': '#FFFFFF' } as React.CSSProperties}>
              <span className="cover__title">Месопотамія</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Месопотамія</a>
            <span className="book-card__meta">Сергій Жадан · 2014</span>
          </div>
          <Button type="button" aria-pressed="false" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Депеш Мод">
            <div className="cover" style={{ '--cover-bg': '#E3B448', '--cover-fg': '#1B1F24' } as React.CSSProperties}>
              <span className="cover__title">Депеш Мод</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Депеш Мод</a>
            <span className="book-card__meta">Сергій Жадан · 2004</span>
          </div>
          <Button type="button" aria-pressed="false" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Anarchy in the UKR">
            <div className="cover" style={{ '--cover-bg': '#1E1E24', '--cover-fg': '#FFFFFF' } as React.CSSProperties}>
              <span className="cover__title">Anarchy in the UKR</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Anarchy in the UKR</a>
            <span className="book-card__meta">Сергій Жадан · 2005</span>
          </div>
          <Button type="button" aria-pressed="false" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
        <article className="book-card">
          <a href="book.html" className="book-card__cover-link" aria-label="Відкрити книгу Гімн демократичної молоді">
            <div className="cover" style={{ '--cover-bg': '#5B4A7A', '--cover-fg': '#FFFFFF' } as React.CSSProperties}>
              <span className="cover__title">Гімн демократичної молоді</span>
              <span className="cover__author">Сергій Жадан</span>
            </div>
          </a>
          <div className="book-card__info">
            <a href="book.html" className="book-card__title">Гімн демократичної молоді</a>
            <span className="book-card__meta">Сергій Жадан · 2006</span>
          </div>
          <Button type="button" aria-pressed="false" data-toggle>
            <span className="when-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg> На полиці</span>
            <span className="when-not-added"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg> На полицю</span>
          </Button>
        </article>
      </div>
    </section>
  </main>
  )
}

export default Main