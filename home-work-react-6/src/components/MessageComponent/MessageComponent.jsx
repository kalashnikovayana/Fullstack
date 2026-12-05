import { use } from 'react'
import './MessageComponent.css'

export const MessageComponent = (props) => {
  const message = use(props.messagePromise)

  return <p className="message">☕ {message}</p>
}
