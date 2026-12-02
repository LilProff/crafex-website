import Accent from './Accent.jsx'

// "Craféx" with the accent drawn as its own shape, so it can carry the brand colour.
export default function Wordmark({ className = '', accent }) {
  return (
    <span
      className={`wordmark ${className}`}
      role="img"
      aria-label="Craféx"
      style={accent ? { '--wordmark-accent': accent } : undefined}
    >
      <span aria-hidden="true">Craf</span>
      <span aria-hidden="true" className="wordmark-e">
        e<Accent stout className="wordmark-accent" />
      </span>
      <span aria-hidden="true">x</span>
    </span>
  )
}
