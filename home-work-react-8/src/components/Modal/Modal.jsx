import { useEffect } from 'react'
import styles from './Modal.module.scss'

export const Modal = (props) => {
  const onClose = props.onClose

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.window} onClick={(event) => event.stopPropagation()}>
        {props.children}
      </div>
    </div>
  )
}
