// The mark over the "é": a short stroke leaning up and to the right, a little heavier at the top.
export default function Accent({ className = '', stout = false, ...rest }) {
  // "stout" is the short, heavy cut used above the letter itself.
  if (stout) {
    return (
      <svg viewBox="0 0 64 70" className={className} fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
        <path d="M0 70h30L64 0H32z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 62 100" className={className} fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
      <path d="M0 100h18L62 0H38z" />
    </svg>
  )
}
