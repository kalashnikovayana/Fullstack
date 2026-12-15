import { Link } from 'react-router'
import styles from './Button.module.scss'

export const Button = (props) => {
  let className = styles.button

  if (props.isDark) {
    className += ` ${styles.dark}`
  }

  if (props.isBrown) {
    className += ` ${styles.brown}`
  }

  if (props.isSmall) {
    className += ` ${styles.small}`
  }

  if (props.to) {
    return (
      <Link to={props.to} className={className}>
        {props.text}
      </Link>
    )
  }

  return (
    <button
      className={className}
      type={props.type || 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.text}
    </button>
  )
}
