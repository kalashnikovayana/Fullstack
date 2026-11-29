import { useState } from 'react'
import { Button } from '../Button/Button.jsx'
import { SubmitButton } from '../SubmitButton/SubmitButton.jsx'
import { delay } from '../../api/delay.js'
import './ControlledCheckoutForm.css'

export const ControlledCheckoutForm = (props) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const handleAction = async () => {
    await delay(1500)

    props.onSubmit({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    })
  }

  return (
    <form className="checkout" action={handleAction}>
      <h2 className="checkout__title">Checkout</h2>

      <label className="checkout__field">
        Name
        <input
          className="checkout__input"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <label className="checkout__field">
        Phone
        <input
          className="checkout__input"
          type="tel"
          required
          pattern="\+?[0-9\s()\-]{10,20}"
          title="10–20 digits"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </label>

      <label className="checkout__field">
        Address
        <input
          className="checkout__input"
          required
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
      </label>

      <p className="checkout__total">
        Total: <strong>${props.total.toFixed(2)}</strong>
      </p>

      <SubmitButton text="Confirm order" pendingText="Sending order..." isDark />
      <Button text="Cancel" onClick={props.onCancel} />
    </form>
  )
}
