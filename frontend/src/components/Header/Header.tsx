import { Link, NavLink } from 'react-router'
import Container from '../Container/Container'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Link to="/" className="logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="4" height="16" rx="1" />
            <rect x="9" y="4" width="4" height="16" rx="1" />
            <path d="M15.2 5.6l3.6-1 3.4 14.6-3.6 1z" />
          </svg>
          <span className="logo__text">Полиця</span>
        </Link>
        <nav className="main-nav" aria-label="Головне меню">
          <NavLink to="/">Пошук</NavLink>
          <NavLink to="/shelf">Моя полиця</NavLink>
          <NavLink to="/profile">Профіль</NavLink>
        </nav>
        <div className="user-menu">
          <Link to="/" className="user-menu__logout">Вийти</Link>
          <Link to="/profile" className="avatar" aria-label="Профіль Олени Мельник">ОМ</Link>
        </div>
      </Container>
    </header>
  )
}

export default Header
