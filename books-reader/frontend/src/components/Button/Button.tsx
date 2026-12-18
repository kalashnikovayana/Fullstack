import './Button.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  icon?: React.ReactNode
}

const Button = ({ className, icon, children, ...rest }: ButtonProps) => {
  return (
    <button className={`btn ${className ?? ''}`} {...rest}>
      {icon}
      {children}
    </button>
  )
}

export default Button
