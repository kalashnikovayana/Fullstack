import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../Button/Button.jsx'
import { FormInput } from '../FormInput/FormInput.jsx'
import { delay } from '../../api/delay.js'
import styles from './CheckoutForm.module.scss'

const checkoutSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters'),
  email: z.email('Please enter a valid email'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{10,20}$/, 'Phone must have 10–20 digits'),
  address: z
    .string()
    .trim()
    .min(5, 'Address must be at least 5 characters'),
})

export const CheckoutForm = (props) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
    },
    resolver: zodResolver(checkoutSchema),
    mode: 'onBlur',
  })

  const handleSubmitForm = async (data) => {
    await delay(1500)
    props.onSubmit(data)
  }

  return (
    <form className={styles.checkout} onSubmit={handleSubmit(handleSubmitForm)}>
      <h2 className={styles.title}>Checkout</h2>

      <FormInput
        label="Name"
        placeholder="Your name"
        error={errors.name}
        {...register('name')}
      />

      <FormInput
        label="Email"
        type="email"
        placeholder="you@gmail.com"
        error={errors.email}
        {...register('email')}
      />

      <FormInput
        label="Phone"
        type="tel"
        placeholder="+380 00 000 00 00"
        error={errors.phone}
        {...register('phone')}
      />

      <FormInput
        label="Address"
        placeholder="City, street, house"
        error={errors.address}
        {...register('address')}
      />

      <p className={styles.total}>
        Total: <strong>${props.total.toFixed(2)}</strong>
      </p>

      <Button
        type="submit"
        text={isSubmitting ? 'Sending order...' : 'Confirm order'}
        isDark
        disabled={!isValid || isSubmitting}
      />
      <Button text="Cancel" onClick={props.onCancel} />
    </form>
  )
}
