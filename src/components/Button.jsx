import { Link } from 'react-router-dom'

// variant: 'ink' (default), 'purple', 'sun' or 'paper'. Pass "to" for a page, "href" for an outside link.
// Written out in full so the stylesheet builder can see each class name.
const variants = { ink: '', purple: 'btn-purple', sun: 'btn-sun', paper: 'btn-paper' }

export default function Button({ to, href, variant = 'ink', className = '', children, ...rest }) {
  const cls = ['btn', variants[variant], className].filter(Boolean).join(' ')
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
