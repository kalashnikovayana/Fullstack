import { Outlet } from 'react-router'
import { Header } from '../Header/Header.jsx'
import { Footer } from '../Footer/Footer.jsx'

export const Layout = (props) => {
  return (
    <>
      <Header cartCount={props.cartCount} />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  )
}
