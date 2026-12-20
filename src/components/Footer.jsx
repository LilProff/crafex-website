import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Wordmark from './Wordmark.jsx'
import Button from './Button.jsx'
import { BrandIcon } from './Icons.jsx'
import { site } from '../content/site.js'
import { services } from '../content/services.js'
import { whatsappUrl } from '../lib/enquiry.js'

const pages = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Route({ href, icon, label, value, outside }) {
  const body = (
    <>
      <span className="route-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="t-small mute block">{label}</span>
        <span className="block break-words font-semibold">{value}</span>
      </span>
    </>
  )
  if (!href) return <div className="route">{body}</div>
  return (
    <a className="route" href={href} {...(outside ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {body}
    </a>
  )
}

export default function Footer() {
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="on-ink overflow-hidden">
      <div className="wrap pt-[clamp(4rem,8vw,7rem)]">
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 className="display t-xl lg:col-span-8">Have a brand to grow? Let’s talk.</h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button to="/contact#enquiry" variant="sun">
              Start an enquiry
            </Button>
          </div>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-x-8 gap-y-6 border-y border-paper/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <Route
            href={whatsappUrl()}
            outside
            icon={<BrandIcon name="WhatsApp" />}
            label="WhatsApp"
            value="Message us"
          />
          <Route href={`tel:+${site.phoneE164}`} icon={<Phone strokeWidth={1.8} />} label="Call" value={site.phoneDisplay} />
          <Route href={`mailto:${site.email}`} icon={<Mail strokeWidth={1.8} />} label="Email" value={site.email} />
          <Route icon={<MapPin strokeWidth={1.8} />} label="Office" value={site.address} />
        </div>

        <div className="grid gap-x-8 gap-y-10 py-[clamp(2.5rem,5vw,4rem)] sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="display t-md">{site.signoff}.</p>
            <p className="mute measure mt-4 max-w-[26rem]">{site.what}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className="label">Explore</h2>
            <ul className="mt-4 space-y-2">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link className="link mute hover:!text-sun" to={page.to}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="label">Services</h2>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link className="link mute hover:!text-sun" to={`/services#${service.slug}`}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label">Follow us</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {site.socials
                .filter((social) => social.url)
                .map((social) => (
                  <li key={social.label}>
                    <a
                      className="icon-btn"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label}, ${social.handle}`}
                    >
                      <BrandIcon name={social.label} />
                    </a>
                  </li>
                ))}
            </ul>
            <p className="mute t-small mt-4">{site.socials[0].handle} everywhere</p>
          </div>
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <Wordmark className="footer-mark" accent="var(--sun)" />
      </div>

      <div className="wrap">
        <div className="flex items-center justify-between gap-6 border-t border-paper/10 py-6">
        <span className="t-small mute">
          © {new Date().getFullYear()} {site.name}. Lagos, and wherever you are.
        </span>
        <button type="button" className="icon-btn" onClick={toTop} aria-label="Back to the top">
          <ArrowUp strokeWidth={2} />
        </button>
        </div>
      </div>
    </footer>
  )
}
