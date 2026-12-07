import { useState } from 'react'
import BrandTile from './BrandTile.jsx'
import { brands } from '../content/work.js'

// The row is drawn twice and slid left by exactly one copy, so the loop never shows a seam.
// The second copy is hidden from screen readers. People who turn off motion on their device
// get one still, wrapped row instead (see "Logo stream" in index.css).
function Row({ copy = false }) {
  return (
    <ul className="stream-row" aria-hidden={copy || undefined}>
      {brands.map((brand) => (
        <li key={brand.name}>
          <BrandTile brand={brand} decorative={copy} />
        </li>
      ))}
    </ul>
  )
}

export default function LogoStream() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="stream brands" aria-labelledby="trusted">
      <div className="wrap stream-head">
        <h2 id="trusted" className="label">
          Brands that have trusted us
        </h2>
        <button type="button" className="stream-toggle" onClick={() => setPaused((p) => !p)}>
          {paused ? 'Play' : 'Pause'}
          <span className="sr-only"> the moving logos</span>
        </button>
      </div>
      <div className={`stream-view${paused ? ' is-paused' : ''}`}>
        <div className="stream-track">
          <Row />
          <Row copy />
        </div>
      </div>
    </section>
  )
}
