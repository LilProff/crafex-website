import { images } from '../content/images.js'

// Shows a picture from the registry.
// A stand-in is printed in the brand purple and carries a visible tag, so it can never be
// mistaken for Craféx's own work. A real photo (standIn: false) shows in full colour, untagged.
export default function Picture({ name, ratio = '4 / 3', cut = true, eager = false, className = '', position = 'center' }) {
  const img = images[name]
  if (!img) return null
  return (
    <figure className={`relative ${className}`}>
      <div className={`relative overflow-hidden ${cut ? 'cut' : ''}`} style={{ aspectRatio: ratio }}>
        <img
          src={img.src}
          alt={img.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full object-cover ${img.standIn ? 'grayscale contrast-[1.12]' : ''}`}
          style={{ objectPosition: position }}
        />
        {img.standIn && <div className="absolute inset-0 bg-purple mix-blend-multiply" aria-hidden="true" />}
      </div>
      {img.standIn && <figcaption className="standin-tag">Stand-in photo</figcaption>}
    </figure>
  )
}
