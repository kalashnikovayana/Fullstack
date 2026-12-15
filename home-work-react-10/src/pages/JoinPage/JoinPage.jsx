import { RegisterForm } from '../../components/RegisterForm/RegisterForm.jsx'
import styles from './JoinPage.module.scss'

const benefits = [
  'Free coffee on your birthday',
  '10% off every order in the app',
  'Early access to workshops and events',
  'Member-only cupping sessions',
]

export const JoinPage = () => {
  return (
    <section className="container">
      <div className={styles.content}>
        <div>
          <h1 className="page-title">Join IMAJI Coffee Club</h1>
          <p className="text">
            Become a member of our community. It is free and takes less than
            a minute.
          </p>

          <ul className={styles.benefits}>
            {benefits.map((benefit) => {
              return <li key={benefit}>{benefit}</li>
            })}
          </ul>
        </div>

        <div className={styles.formBox}>
          <RegisterForm />
        </div>
      </div>
    </section>
  )
}
