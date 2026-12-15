import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormHelperText from '@mui/material/FormHelperText'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { delay } from '../../api/delay.js'
import styles from './RegisterForm.module.scss'

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters'),
    email: z.email('Please enter a valid email'),
    age: z.coerce
      .number({ error: 'Please enter your age' })
      .min(16, 'You must be at least 16 years old')
      .max(100, 'Please enter a real age'),
    drink: z.string().min(1, 'Choose your favorite drink'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must have at least one capital letter')
      .regex(/[0-9]/, 'Password must have at least one number'),
    confirmPassword: z.string().min(1, 'Please repeat the password'),
    terms: z.boolean().refine((value) => value === true, {
      message: 'You must accept the community rules',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

const drinks = ['Espresso', 'Cappuccino', 'Latte', 'Cold Brew', 'Matcha']

const getHelperText = (error) => {
  return error ? error.message : ''
}

export const RegisterForm = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [memberName, setMemberName] = useState('')

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      age: '',
      drink: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
  })

  const handleSubmitForm = async (data) => {
    await delay(1500)

    const member = {
      name: data.name,
      email: data.email,
      age: data.age,
      drink: data.drink,
    }

    localStorage.setItem('coffee-member', JSON.stringify(member))
    setMemberName(data.name)
    reset()
  }

  const passwordType = isPasswordVisible ? 'text' : 'password'

  const passwordButton = (
    <InputAdornment position="end">
      <IconButton
        aria-label="Show password"
        edge="end"
        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
      >
        {isPasswordVisible ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  )

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleSubmitForm)}>
      {memberName && (
        <Alert severity="success" onClose={() => setMemberName('')}>
          Welcome to the club, {memberName}! Check your email for the
          member card.
        </Alert>
      )}

      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Name"
            fullWidth
            error={Boolean(errors.name)}
            helperText={getHelperText(errors.name)}
          />
        )}
      />

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Email"
            type="email"
            fullWidth
            error={Boolean(errors.email)}
            helperText={getHelperText(errors.email)}
          />
        )}
      />

      <div className={styles.row}>
        <Controller
          name="age"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Age"
              type="number"
              error={Boolean(errors.age)}
              helperText={getHelperText(errors.age)}
            />
          )}
        />

        <Controller
          name="drink"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Favorite drink"
              error={Boolean(errors.drink)}
              helperText={getHelperText(errors.drink)}
            >
              {drinks.map((drink) => {
                return (
                  <MenuItem key={drink} value={drink}>
                    {drink}
                  </MenuItem>
                )
              })}
            </TextField>
          )}
        />
      </div>

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Password"
            type={passwordType}
            fullWidth
            error={Boolean(errors.password)}
            helperText={getHelperText(errors.password)}
            slotProps={{ input: { endAdornment: passwordButton } }}
          />
        )}
      />

      <Controller
        name="confirmPassword"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Repeat password"
            type={passwordType}
            fullWidth
            error={Boolean(errors.confirmPassword)}
            helperText={getHelperText(errors.confirmPassword)}
          />
        )}
      />

      <div>
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              label="I accept the community rules"
              control={
                <Checkbox
                  checked={field.value}
                  onChange={(event) => field.onChange(event.target.checked)}
                  onBlur={field.onBlur}
                />
              }
            />
          )}
        />
        {errors.terms && (
          <FormHelperText error>{errors.terms.message}</FormHelperText>
        )}
      </div>

      <div className={styles.buttons}>
        <Button
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          disabled={!isValid}
        >
          Join the club
        </Button>
        <Button variant="outlined" color="inherit" onClick={() => reset()}>
          Clear
        </Button>
      </div>
    </form>
  )
}
