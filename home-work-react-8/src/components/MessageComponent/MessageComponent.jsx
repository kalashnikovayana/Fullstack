import { use } from 'react'
import styles from './MessageComponent.module.scss'

export const MessageComponent = (props) => {
  const message = use(props.messagePromise)

  return <p className={styles.message}>☕ {message}</p>
}

export const MessageLoading = () => {
  return (
    <p className={`${styles.message} ${styles.loading}`}>
      Loading today's special...
    </p>
  )
}
