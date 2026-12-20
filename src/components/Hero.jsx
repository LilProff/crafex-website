import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from './Button.jsx'
import ArrowLink from './ArrowLink.jsx'
import { site } from '../content/site.js'
import { images } from '../content/images.js'
import { MOTION_OK, motionOk } from '../lib/motion.js'

gsap.registerPlugin(ScrollTrigger)

const LEAN = 0.42
const WORD_GAP = 0.2

// The punchline, one word per piece. The pieces are arranged as one, two or three lines
// depending on the screen (see fitHeadline).
const words = `${site.punchline}.`.split(' ')

// Picks the arrangement that lets the headline be largest, and sizes it to fit:
// phones get one word per line; wide screens get one line or two, whichever sets bigger.
function fitHeadline(section, headline) {
  const width = section.clientWidth
  const height = section.clientHeight
  const wide = width >= 1024
  const inset = parseFloat(getComputedStyle(headline).left) || 20
  const available = width - inset * 2
  section.style.setProperty('--hero-size', '100px')
  const ems = [...headline.querySelectorAll('.hero-line > span')].map(
    (span) => span.getBoundingClientRect().width / 100,
  )
  const foot = section.querySelector('.hero-foot')
  const room = foot ? foot.offsetTop - headline.offsetTop - 20 : height * 0.5
  const fit = (lineEms) => Math.min(available / Math.max(...lineEms), room / (lineEms.length * 0.86))

  let lines = 3
  let size = fit(ems)
  if (wide) {
    const oneLine = Math.min(fit([ems[0] + WORD_GAP + ems[1] + WORD_GAP + ems[2]]), height * 0.4)
    const twoLines = fit([ems[0] + WORD_GAP + ems[1], ems[2]])
    lines = twoLines >= oneLine ? 2 : 1
    size = Math.max(oneLine, twoLines)
  }
  section.dataset.lines = String(lines)
  section.style.setProperty('--hero-size', `${Math.max(40, Math.floor(size))}px`)
}

// Corner points of the leaning stroke, clockwise from top left. The stroke is placed
// so that it crosses the headline, wherever the headline has ended up.
function strokePoints(section, headline) {
  const width = section.clientWidth
  const height = section.clientHeight
  const wide = width >= 1024
  const box = headline.getBoundingClientRect()
  const origin = section.getBoundingClientRect()
  const headTop = box.top - origin.top
  const headLeft = box.left - origin.left
  const crossY = headTop + box.height / 2
  const foot = section.querySelector('.hero-foot')
  const footTop = foot ? foot.offsetTop : height * 0.7

  const top = wide ? height * 0.1 : Math.max(headTop - height * 0.035, 56)
  const bottom = wide ? height * 0.92 : Math.min(headTop + box.height + height * 0.03, footTop - 14)
  const run = (bottom - top) * LEAN
  const thickness = width * (wide ? 0.15 : 0.28)
  const crossX = headLeft + box.width * (wide ? 0.6 : 0.36)
  let left = crossX - (bottom - crossY) * LEAN
  left = Math.min(left, width - run - thickness - 8)
  return [
    [left + run, top],
    [left + run + thickness, top],
    [left + thickness, bottom],
    [left, bottom],
  ]
}

// Hands the stroke's corners to the stylesheet, which draws the window from them.
// The stylesheet blends each corner towards the screen's own corner as --o goes from 0 to 1.
function placeStroke(windowEl, points) {
  points.forEach(([x, y], index) => {
    windowEl.style.setProperty(`--x${index + 1}`, `${x.toFixed(1)}px`)
    windowEl.style.setProperty(`--y${index + 1}`, `${y.toFixed(1)}px`)
  })
}

function Headline({ as: Tag = 'h1', decorative = false, className = '', innerRef }) {
  return (
    <Tag ref={innerRef} className={`hero-type display ${className}`} aria-hidden={decorative || undefined}>
      {words.map((word, index) => (
        <span key={word} className="hero-line rise" style={{ '--i': index }}>
          <span>{word}</span>
        </span>
      ))}
    </Tag>
  )
}

// The photograph printed in the brand purple, so paper-coloured type reads on any part of it.
function PurplePrint({ photo }) {
  return (
    <>
      <picture>
        {/* Landscape screens get the widened copy, so the whole person shows, not just the head. */}
        {photo.wide && <source media="(min-aspect-ratio: 1/1)" srcSet={photo.wide} />}
        <img
          src={photo.src}
          alt={photo.alt}
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.15]"
          style={{ objectPosition: photo.position || '50% 28%' }}
        />
      </picture>
      <div className="absolute inset-0 bg-purple mix-blend-multiply" />
    </>
  )
}

export default function Hero() {
  const wrap = useRef(null)
  const root = useRef(null)
  const frame = useRef(null)
  const statement = useRef(null)
  const head = useRef(null)
  const shade = useRef(null)
  const [opens, setOpens] = useState(motionOk)

  useEffect(() => {
    const section = root.current
    const windowEl = frame.current
    const headline = head.current
    const place = () => {
      fitHeadline(section, headline)
      placeStroke(windowEl, strokePoints(section, headline))
    }
    place()
    // The headline is measured again once the real typeface has arrived.
    document.fonts?.ready.then(() => {
      place()
      ScrollTrigger.refresh()
    })

    // The opening screen holds still (it is "sticky" inside a taller wrapper) while the
    // visitor scrolls; the scroll position drives the window from stroke to full screen.
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      setOpens(true)
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onRefresh: place,
        },
      })
      timeline
        .fromTo(windowEl, { '--o': 0 }, { '--o': 1, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo(shade.current, { opacity: 0 }, { opacity: 0.18, ease: 'none', duration: 1 }, 0)
        .fromTo(
          statement.current,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.3 },
          0.72,
        )
        .to({}, { duration: 0.2 })
      return () => setOpens(false)
    })

    let frameId = 0
    const onResize = () => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(place)
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      mm.revert()
    }
  }, [])

  // The wrapper changes height when the opening effect switches on or off.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [opens])

  const photo = images.hero
  const startLines = typeof window !== 'undefined' && window.innerWidth >= 1024 ? '1' : '3'

  return (
    <>
      <div ref={wrap} className={`hero-wrap ${opens ? 'is-opening' : ''}`}>
        <section ref={root} className="hero" aria-label="Introduction" data-lines={startLines}>
          <Headline innerRef={head} />

          <div className="hero-foot settle">
            <p className="t-lead">{site.what}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button to="/contact#enquiry" variant="purple">
                Start an enquiry
              </Button>
              <ArrowLink to="/work">See our work</ArrowLink>
            </div>
          </div>

          <div className="hero-window-outer">
            <div ref={frame} className="hero-window">
              <PurplePrint photo={photo} />
              <div ref={shade} className="absolute inset-0 bg-ink opacity-0" />
              <Headline as="div" decorative className="text-paper" />
              <p ref={statement} className="hero-statement display invisible text-paper opacity-0">
                {site.statement}
              </p>
            </div>
          </div>

          {photo.standIn && (
            <span className="standin-tag" style={{ left: 'auto', right: 0 }}>
              Stand-in photo
            </span>
          )}
        </section>
      </div>

      {/* Shown only to visitors who have asked their device for less motion. */}
      {!opens && (
        <section className="on-purple band relative overflow-hidden">
          <PurplePrint photo={{ ...photo, alt: '' }} />
          <div className="wrap relative">
            <p className="display t-lg max-w-[20em]">{site.statement}</p>
          </div>
        </section>
      )}
    </>
  )
}
