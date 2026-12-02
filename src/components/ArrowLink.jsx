import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

// Words beside a round icon. The default icon is an arrow that tips forward under the pointer;
// pass "icon" to show something else (a WhatsApp mark, an envelope).
export default function ArrowLink({ to, href, icon, children, className = '', ...rest }) {
  const inner = (
    <>
      <span>{children}</span>
      <span className="orb" aria-hidden="true">
        {icon || <ArrowUpRight className="tip" strokeWidth={2} />}
      </span>
    </>
  )
  const cls = `arrow-link ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  )
}
