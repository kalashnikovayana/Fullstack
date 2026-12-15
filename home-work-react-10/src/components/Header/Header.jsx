import { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { useSelector } from 'react-redux'
import { ThemeContext } from '../../context/ThemeContext.jsx'
import styles from './Header.module.scss'

const links = [
  { to: '/', text: 'Home' },
  { to: '/story', text: 'Story' },
  { to: '/menu', text: 'Menu' },
  { to: '/space', text: 'Space' },
  { to: '/community', text: 'Community' },
  { to: '/news', text: 'News' },
]

const getLinkClass = ({ isActive }) => {
  return isActive ? `${styles.link} ${styles.active}` : styles.link
}

export const Header = () => {
  const cart = useSelector((state) => state.cart.items)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          IMAJI <span>Coffee.</span>
        </Link>

        <nav className={styles.nav}>
          {links.map((link) => {
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={getLinkClass}
              >
                {link.text}
              </NavLink>
            )
          })}

          <button className={styles.themeButton} onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>

          <NavLink to="/cart" className={styles.cart}>
            Cart ({cartCount})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
