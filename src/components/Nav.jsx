import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Mail, MessageSquareText, PenLine } from 'lucide-react'
import Wordmark from './Wordmark.jsx'
import Button from './Button.jsx'
import ArrowLink from './ArrowLink.jsx'
import { BrandIcon } from './Icons.jsx'
import { navGroups } from '../content/nav.js'
import { images } from '../content/images.js'
import { site } from '../content/site.js'
import { whatsappUrl } from '../lib/enquiry.js'

const itemIcons = {
  form: <PenLine strokeWidth={1.8} />,
  whatsapp: <BrandIcon name="WhatsApp" />,
  mail: <Mail strokeWidth={1.8} />,
  faq: <MessageSquareText strokeWidth={1.8} />,
}

// A panel item can be a page link ("to"), an outside link ("href"), or the WhatsApp chat.
function ItemLink({ item, className, style, children, onNavigate }) {
  if (item.to) {
    return (
      <Link to={item.to} className={className} style={style} onClick={onNavigate}>
        {children}
      </Link>
    )
  }
  const href = item.href === 'whatsapp' ? whatsappUrl() : item.href
  const outside = href.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      style={style}
      onClick={onNavigate}
      {...(outside ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

function PanelThumb({ item, index, onNavigate }) {
  const img = images[item.image]
  return (
    <li>
      <ItemLink item={item} className="mega-thumb" style={{ '--i': index }} onNavigate={onNavigate}>
        <span className="mega-thumb-pic cut">
          {img && <img src={img.src} alt="" loading="lazy" />}
          {!img && item.logo && <img className="mega-thumb-logo" src={`/logos/${item.logo}.png`} alt="" loading="lazy" />}
          {img?.standIn && <span className="mega-thumb-tint" />}
        </span>
        <span className="mega-thumb-title">
          <span>{item.title}</span>
          <ArrowUpRight className="mi-arrow" strokeWidth={2} aria-hidden="true" />
        </span>
      </ItemLink>
    </li>
  )
}

function PanelItem({ item, index, onNavigate }) {
  return (
    <li>
      <ItemLink item={item} className="mega-item" style={{ '--i': index }} onNavigate={onNavigate}>
        {item.icon && (
          <span className="route-icon" aria-hidden="true">
            {itemIcons[item.icon]}
          </span>
        )}
        <span className="min-w-0">
          <span className="mi-title">{item.title}</span>
          {item.line && <span className="mi-line">{item.line}</span>}
        </span>
        <ArrowUpRight className="mi-arrow" strokeWidth={2} aria-hidden="true" />
      </ItemLink>
    </li>
  )
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [panel, setPanel] = useState(null)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const header = useRef(null)
  const closeTimer = useRef(0)
  const { pathname, hash } = useLocation()

  const close = () => {
    clearTimeout(closeTimer.current)
    setPanel(null)
  }
  const openPanel = (key) => {
    clearTimeout(closeTimer.current)
    setPanel(key)
  }
  const closeSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setPanel(null), 160)
  }

  useEffect(() => {
    setMenuOpen(false)
    close()
  }, [pathname, hash])

  // Slides away while reading down, returns on the way back up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 24)
      setHidden(y > last && y > 160)
      if (Math.abs(y - last) > 40) setPanel(null)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!panel) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      header.current?.querySelector(`[data-trigger="${panel}"]`)?.focus()
      setPanel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop()
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.__lenis?.start()
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const group = navGroups.find((g) => g.key === panel)
  const bright = solid || panel
  const bar = [
    'site-header fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-out',
    hidden && !menuOpen && !panel ? '-translate-y-full' : 'translate-y-0',
    menuOpen ? 'text-paper' : bright ? 'bg-paper text-ink shadow-[0_1px_0_rgba(27,16,34,0.1)]' : 'text-ink',
  ].join(' ')

  return (
    <>
      <div
        className={`mega-scrim ${panel ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={close}
        onMouseEnter={closeSoon}
      />
      <header
        ref={header}
        className={bar}
        onMouseLeave={closeSoon}
        onBlur={(event) => {
          if (!header.current?.contains(event.relatedTarget)) close()
        }}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Craféx Creative, home">
            <img src="/logo.png" alt="" width="40" height="40" className="h-9 w-9 md:h-10 md:w-10" />
            <Wordmark className="text-[1.5rem] md:text-[1.7rem]" accent={menuOpen ? 'var(--sun)' : undefined} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            <ul className="flex items-center gap-8">
              {navGroups.map((g) => (
                <li key={g.key} onMouseEnter={() => openPanel(g.key)}>
                  <NavLink
                    to={g.to}
                    data-trigger={g.key}
                    className={({ isActive }) => `site-nav-link ${isActive ? 'is-current' : ''}`}
                    aria-haspopup="true"
                    aria-expanded={panel === g.key}
                    aria-controls="mega-panel"
                    onFocus={() => openPanel(g.key)}
                    onClick={close}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault()
                        openPanel(g.key)
                        requestAnimationFrame(() => header.current?.querySelector('#mega-panel a')?.focus())
                      }
                    }}
                  >
                    {g.label}
                    <ChevronDown className="chev" strokeWidth={2.2} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button to="/contact#enquiry" className="!min-h-[3rem]" onMouseEnter={closeSoon}>
              Start an enquiry
            </Button>
          </nav>

          <button
            type="button"
            className="menu-toggle lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="menu-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        <div
          id="mega-panel"
          className={`mega hidden lg:block ${panel ? 'is-open' : ''}`}
          onMouseEnter={() => clearTimeout(closeTimer.current)}
        >
          {group && (
            <div key={group.key} className="wrap grid grid-cols-12 gap-x-10 pb-12 pt-10">
              <div className="col-span-4 pr-6">
                <p className="display t-lg mega-rise" style={{ '--i': 0 }}>
                  {group.label}
                </p>
                <p className="mute mega-rise mt-4 max-w-[24rem]" style={{ '--i': 1 }}>
                  {group.intro}
                </p>
                <ArrowLink to={group.to} className="mega-rise mt-8" style={{ '--i': 2 }} onClick={close}>
                  {group.cta}
                </ArrowLink>
              </div>
              {group.layout === 'thumbs' ? (
                <ul className="col-span-8 grid grid-cols-4 gap-5">
                  {group.items.map((item, index) => (
                    <PanelThumb key={item.title} item={item} index={index + 2} onNavigate={close} />
                  ))}
                </ul>
              ) : (
                <ul className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-1">
                  {group.items.map((item, index) => (
                    <PanelItem key={item.title} item={item} index={index + 2} onNavigate={close} />
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </header>

      <div
        id="menu"
        data-lenis-prevent
        className={`on-ink fixed inset-0 z-40 overflow-y-auto pb-10 pt-[calc(var(--nav-h)+1.5rem)] transition-[clip-path,visibility] duration-500 ease-out lg:hidden ${
          menuOpen ? 'visible' : 'invisible'
        }`}
        style={{
          clipPath: menuOpen
            ? 'polygon(0 0, 160% 0, 100% 100%, 0 100%)'
            : 'polygon(160% 0, 160% 0, 100% 100%, 100% 100%)',
        }}
      >
        <nav aria-label="Main, small screen" className="wrap">
          <ul className="divide-y divide-paper/10 border-y border-paper/10">
            {navGroups.map((g) => (
              <li key={g.key} className="py-5">
                <NavLink to={g.to} className="display t-lg flex items-center justify-between gap-4">
                  {({ isActive }) => (
                    <>
                      <span className={isActive ? 'text-sun' : ''}>{g.label}</span>
                      <ArrowUpRight className="h-6 w-6 flex-none text-sun" strokeWidth={2} aria-hidden="true" />
                    </>
                  )}
                </NavLink>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {g.items.map((item) => (
                    <li key={item.title}>
                      <ItemLink item={item} className="link t-small mute inline-block">
                        {item.title}
                      </ItemLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap mt-10 flex flex-wrap items-center gap-4">
          <Button to="/contact#enquiry" variant="sun">
            Start an enquiry
          </Button>
          <a className="icon-btn" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <BrandIcon name="WhatsApp" />
          </a>
          <a className="icon-btn" href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>
            <Mail strokeWidth={1.8} />
          </a>
          {site.socials
            .filter((social) => social.url)
            .map((social) => (
              <a
                key={social.label}
                className="icon-btn"
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <BrandIcon name={social.label} />
              </a>
            ))}
        </div>
      </div>
    </>
  )
}
