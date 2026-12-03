import { Link } from 'react-router-dom'
import { services } from '../content/services.js'

// The six services as full-width rows. Each row leads to its section on the Services page.
export default function ServiceList() {
  return (
    <ul className="border-t border-ink/15">
      {services.map((service) => (
        <li key={service.slug}>
          <Link to={`/services#${service.slug}`} className="service-row">
            <span className="display t-lg">{service.name}</span>
            <span className="mute max-w-[34rem] transition-colors duration-200">{service.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
