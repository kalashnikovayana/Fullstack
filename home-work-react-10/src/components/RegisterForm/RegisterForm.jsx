import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../Button/Button.jsx'
import { FormInput } from '../FormInput/FormInput.jsx'
import { delay } from '../../api/delay.js'
import styles from './RegisterForm.module.scss'

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters'),
    email: z.email('Please enter a valid email'),
    age: z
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

export const RegisterForm = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const [memberName, setMemberName] = useState('')

  const {
    register,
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

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleSubmitForm)}>
      {memberName && (
        <p className={styles.success}>
          Welcome to the club, {memberName}! Check your email for the
          member card.
        </p>
      )}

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

      <div className={styles.row}>
        <FormInput
          label="Age"
          type="number"
          placeholder="18"
          error={errors.age}
          {...register('age', { valueAsNumber: true })}
        />

        <label className={styles.field}>
          Favorite drink
          <select
            className={errors.drink ? `${styles.select} ${styles.selectError}` : styles.select}
            {...register('drink')}
          >
            <option value="">Choose a drink</option>
            {drinks.map((drink) => {
              return (
                <option key={drink} value={drink}>
                  {drink}
                </option>
              )
            })}
          </select>
          {errors.drink && (
            <span className={styles.error}>{errors.drink.message}</span>
          )}
        </label>
      </div>

      <FormInput
        label="Password"
        type={passwordType}
        placeholder="At least 8 characters"
        error={errors.password}
        {...register('password')}
      />

      <FormInput
        label="Repeat password"
        type={passwordType}
        placeholder="Repeat the password"
        error={errors.confirmPassword}
        {...register('confirmPassword')}
      />

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={isPasswordVisible}
          onChange={() => setIsPasswordVisible(!isPasswordVisible)}
        />
        Show password
      </label>

      <label className={styles.checkbox}>
        <input type="checkbox" {...register('terms')} />
        I accept the community rules
      </label>
      {errors.terms && (
        <span className={styles.error}>{errors.terms.message}</span>
      )}

      <div className={styles.buttons}>
        <Button
          type="submit"
          text={isSubmitting ? 'Sending...' : 'Join the club'}
          isDark
          disabled={!isValid || isSubmitting}
        />
        <Button text="Clear" onClick={() => reset()} />
      </div>
    </form>
  )
}
