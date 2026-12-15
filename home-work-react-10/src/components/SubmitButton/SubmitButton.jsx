import { useFormStatus } from 'react-dom'
import { Button } from '../Button/Button.jsx'

export const SubmitButton = (props) => {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      text={pending ? props.pendingText : props.text}
      disabled={pending || props.disabled}
      isDark={props.isDark}
      isSmall={props.isSmall}
    />
  )
}
