import './Button.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
}

const Button = ({ className, children, ...rest }: ButtonProps) => {
  return (
    <button className={`btn ${className ?? ''}`} {...rest}>
      {children}
    </button>
  )
}

export default Button
