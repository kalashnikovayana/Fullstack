import { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { CartContext } from '../../context/CartContext.jsx'
import './Header.css'

const links = [
  { to: '/', text: 'Home' },
  { to: '/story', text: 'Story' },
  { to: '/menu', text: 'Menu' },
  { to: '/space', text: 'Space' },
  { to: '/community', text: 'Community' },
  { to: '/news', text: 'News' },
]

const getLinkClass = ({ isActive }) => {
  return isActive ? 'header__link header__link--active' : 'header__link'
}

export const Header = () => {
  const { cartCount } = useContext(CartContext)

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          IMAJI <span>Coffee.</span>
        </Link>

        <nav className="header__nav">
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

          <NavLink to="/cart" className="header__cart">
            Cart ({cartCount})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
