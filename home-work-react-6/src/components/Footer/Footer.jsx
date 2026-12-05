import { Link } from 'react-router'
import './Footer.css'

const socials = ['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Telegram']

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <h2 className="footer__title">Our Location</h2>

        <p className="footer__address">
          Jl. Bangkringan No 19, RT.11/RW.2, Kota Surabaya, 60124
        </p>
        <p className="footer__info">
          <strong>Customer Service</strong> +6282-2876-6862
        </p>
        <p className="footer__info">
          <strong>We Are Open from</strong> Sun – Mon 10 AM – 22 PM
        </p>

        <div className="footer__bottom">
          <ul className="footer__socials">
            {socials.map((social) => {
              return <li key={social}>{social}</li>
            })}
          </ul>

          <div className="footer__apps">
            <span>Delivery Order</span>
            <span className="footer__app">App Store</span>
            <span className="footer__app">Google Play</span>
          </div>
        </div>

        <div className="footer__copyright">
          <span>© 2023 IMAJI COFFEE. All rights reserved</span>
          <Link to="/" className="footer__link">
            Terms and Conditions | Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
