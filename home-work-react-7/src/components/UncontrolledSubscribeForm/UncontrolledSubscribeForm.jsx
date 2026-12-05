import { useActionState } from 'react'
import { Button } from '../Button/Button.jsx'
import { delay } from '../../api/delay.js'
import './UncontrolledSubscribeForm.css'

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
    <section className="subscribe">
      <h2 className="subscribe__title">Get 20% Off</h2>
      <p className="subscribe__text">
        Subscribe and get a promo code for your first order.
      </p>

      <form className="subscribe__form" action={formAction}>
        <input
          name="email"
          className="subscribe__input"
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
        <p className="subscribe__success">{formState.message}</p>
      )}

      {formState.success === false && (
        <p className="subscribe__error">{formState.message}</p>
      )}
    </section>
  )
}
