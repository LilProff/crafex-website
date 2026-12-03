import Accent from './Accent.jsx'

const tones = { purple: 'var(--purple)', sun: 'var(--sun)', lilac: 'var(--lilac)', ink: 'var(--ink)' }

// Opening block for the inner pages: a large title, one paragraph, and the accent at full height.
export default function PageHead({ title, lead, tone = 'purple', size = 't-hero', children }) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <header className="relative overflow-hidden">
      <Accent className="page-accent" style={{ color: tones[tone] }} />
      <div className="wrap relative pb-[clamp(3rem,7vw,6rem)] pt-[calc(var(--nav-h)+clamp(2.5rem,8vw,6.5rem))]">
        <h1 className={`display ${size} max-w-[11em]`}>
          {lines.map((line, index) => (
            <span key={line} className="hero-line rise" style={{ '--i': index }}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        {lead && <p className="t-lead measure settle mt-8">{lead}</p>}
        {children && <div className="settle mt-8">{children}</div>}
      </div>
    </header>
  )
}
