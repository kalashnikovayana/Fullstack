import { Button } from '../../components/Button/Button.jsx'
import styles from './NotFoundPage.module.scss'

export const NotFoundPage = () => {
  return (
    <section className={`container ${styles.notFound}`}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.text}>Oops! This page does not exist.</p>
      <Button to="/" text="Back to home" />
    </section>
  )
}
