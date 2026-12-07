import { logoSize } from '../lib/logos.js'

// One client brand: its one-colour logo, or its name in the site lettering until a logo arrives.
// `decorative` is for the repeated copy in the moving row, which screen readers skip.
export default function BrandTile({ brand, decorative = false }) {
  if (!brand.logo) return <span className="brand-name">{brand.name}</span>

  const { width, height } = logoSize(brand.ratio)
  return (
    <img
      className="brand-logo"
      src={`/logos/${brand.logo}.png`}
      alt={decorative ? '' : brand.name}
      width={width}
      height={height}
      style={{ '--w': `${width}px` }}
      decoding="async"
    />
  )
}
