import { Link } from 'react-router'
import styles from './Footer.module.scss'

const socials = ['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Telegram']

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Our Location</h2>

        <p className={styles.info}>
          Jl. Bangkringan No 19, RT.11/RW.2, Kota Surabaya, 60124
        </p>
        <p className={styles.info}>
          <strong>Customer Service</strong> +6282-2876-6862
        </p>
        <p className={styles.info}>
          <strong>We Are Open from</strong> Sun – Mon 10 AM – 22 PM
        </p>

        <div className={styles.bottom}>
          <ul className={styles.socials}>
            {socials.map((social) => {
              return <li key={social}>{social}</li>
            })}
          </ul>

          <div className={styles.apps}>
            <span>Delivery Order</span>
            <span className={styles.app}>App Store</span>
            <span className={styles.app}>Google Play</span>
          </div>
        </div>

        <div className={styles.copyright}>
          <span>© 2023 IMAJI COFFEE. All rights reserved</span>
          <Link to="/" className={styles.link}>
            Terms and Conditions | Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
