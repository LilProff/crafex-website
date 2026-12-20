import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// A full-screen viewer for one album. It uses the browser's own dialog, which already traps the
// keyboard focus, closes on Escape and hands focus back to the picture that was clicked.
// `index` is the open picture's place in `photos`, or null when closed.
export default function Lightbox({ photos, index, onClose, onMove }) {
  const dialog = useRef(null)
  const open = index !== null && photos[index]

  useEffect(() => {
    const el = dialog.current
    if (!el) return undefined
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
    // Stop the page scrolling behind the viewer.
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const move = (step) => onMove((index + step + photos.length) % photos.length)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  const current = open ? photos[index] : null

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Photo viewer"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      {current && (
        <figure className="lightbox-figure">
          <img key={current.src} src={current.src} alt={current.alt} width={current.w} height={current.h} />
          <figcaption>
            <span>{current.alt}</span>
            <span className="lightbox-count">
              {index + 1} of {photos.length}
            </span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close the photo viewer">
        <X aria-hidden="true" />
      </button>
      {photos.length > 1 && (
        <>
          <button type="button" className="lightbox-btn lightbox-prev" onClick={() => move(-1)} aria-label="Previous photo">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="lightbox-btn lightbox-next" onClick={() => move(1)} aria-label="Next photo">
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  )
}
