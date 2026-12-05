import styles from './FormInput.module.scss'

export const FormInput = (props) => {
  const { label, error, ...inputProps } = props

  const inputClass = error ? `${styles.input} ${styles.inputError}` : styles.input

  return (
    <label className={styles.field}>
      {label}
      <input className={inputClass} {...inputProps} />
      {error && <span className={styles.error}>{error.message}</span>}
    </label>
  )
}
