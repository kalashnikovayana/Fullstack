import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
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

const fields = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'address', label: 'Address', type: 'text' },
]

export const CheckoutForm = (props) => {
  const {
    control,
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
    mode: 'onTouched',
  })

  const handleSubmitForm = async (data) => {
    await delay(1500)
    props.onSubmit(data)
  }

  return (
    <form className={styles.checkout} onSubmit={handleSubmit(handleSubmitForm)}>
      <h2 className={styles.title}>Checkout</h2>

      {fields.map((item) => {
        const error = errors[item.name]

        return (
          <Controller
            key={item.name}
            name={item.name}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={item.label}
                type={item.type}
                size="small"
                fullWidth
                error={Boolean(error)}
                helperText={error ? error.message : ''}
              />
            )}
          />
        )
      })}

      <p className={styles.total}>
        Total: <strong>${props.total.toFixed(2)}</strong>
      </p>

      <Button
        type="submit"
        variant="contained"
        size="large"
        loading={isSubmitting}
        disabled={!isValid}
      >
        Confirm order
      </Button>
      <Button variant="outlined" color="inherit" onClick={props.onCancel}>
        Cancel
      </Button>
    </form>
  )
}
