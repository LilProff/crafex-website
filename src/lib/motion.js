import { useEffect } from 'react'

// Scroll-driven effects run only if the visitor has not asked their device for less motion.
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// The sideways "how we work" row also needs a wide screen.
export const WIDE_MOTION = `(min-width: 1024px) and ${MOTION_OK}`

const matches = (query) => typeof window !== 'undefined' && window.matchMedia(query).matches

export const motionOk = () => matches(MOTION_OK)
export const reducedMotion = () => matches('(prefers-reduced-motion: reduce)')

export function useTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
