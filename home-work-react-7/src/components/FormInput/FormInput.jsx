import './FormInput.css'

export const FormInput = (props) => {
  const { label, error, ...inputProps } = props

  const inputClass = error ? 'form-input__field form-input__field--error' : 'form-input__field'

  return (
    <label className="form-input">
      {label}
      <input className={inputClass} {...inputProps} />
      {error && <span className="form-input__error">{error.message}</span>}
    </label>
  )
}
