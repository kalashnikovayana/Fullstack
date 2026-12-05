import { useActionState } from 'react'
import { Button } from '../Button/Button.jsx'
import { delay } from '../../api/delay.js'
import styles from './UncontrolledSubscribeForm.module.scss'

const subscribe = async (previousState, formData) => {
  const email = formData.get('email').trim()

  if (!email.includes('@')) {
    return { success: false, message: 'Please enter a valid email' }
  }

  await delay(1000)

  return { success: true, message: `Thank you! Promo code is sent to ${email}` }
}

export const UncontrolledSubscribeForm = () => {
  const [formState, formAction, isPending] = useActionState(subscribe, {})

  return (
    <section className={styles.subscribe}>
      <h2 className={styles.title}>Get 20% Off</h2>
      <p className={styles.text}>
        Subscribe and get a promo code for your first order.
      </p>

      <form className={styles.form} action={formAction}>
        <input
          name="email"
          className={styles.input}
          type="email"
          placeholder="Your email"
          required
        />
        <Button
          text={isPending ? 'Sending...' : 'Subscribe'}
          type="submit"
          isDark
          disabled={isPending}
        />
      </form>

      {formState.success && (
        <p className={styles.success}>{formState.message}</p>
      )}

      {formState.success === false && (
        <p className={styles.error}>{formState.message}</p>
      )}
    </section>
  )
}
