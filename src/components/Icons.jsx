import { siInstagram, siTiktok, siX, siWhatsapp, siFacebook } from 'simple-icons'

// Brand marks, drawn from the Simple Icons set. Each is one filled path on a 24 by 24 grid.
const brands = {
  Instagram: siInstagram,
  TikTok: siTiktok,
  X: siX,
  WhatsApp: siWhatsapp,
  Facebook: siFacebook,
}

export function BrandIcon({ name, className = '' }) {
  const icon = brands[name]
  if (!icon) return null
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  )
}
