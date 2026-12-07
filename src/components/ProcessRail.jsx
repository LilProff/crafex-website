import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { steps } from '../content/process.js'
import { WIDE_MOTION } from '../lib/motion.js'

gsap.registerPlugin(ScrollTrigger)

// Six steps. A plain grid by default; on wide screens with motion allowed it becomes one
// row that travels sideways while the section holds still.
export default function ProcessRail() {
  const root = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const section = root.current
    const row = track.current
    const mm = gsap.matchMedia()
    mm.add(WIDE_MOTION, () => {
      section.classList.add('is-rail')
      const distance = () => Math.max(0, row.scrollWidth - window.innerWidth)
      const tween = gsap.to(row, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(row, { clearProps: 'transform' })
        section.classList.remove('is-rail')
      }
    })
    return () => mm.revert()
  }, [])

  // The plain <div> belongs to React and is never moved. Pinning moves the <section> into a
  // wrapper GSAP creates; without this <div>, leaving the page made React try to remove the
  // section from a parent it no longer had, which blanked the whole site.
  return (
    <div>
      <section ref={root} className="rail on-ink band" aria-labelledby="how-we-work">
        <div className="wrap grid items-end gap-6 md:grid-cols-12">
          <h2 id="how-we-work" className="display t-xl md:col-span-7">
            How we work
          </h2>
          <p className="t-lead mute md:col-span-5">
            Six steps from the first chat to delivery. You approve the work before anything is published.
          </p>
        </div>
        <div className="rail-viewport mt-[clamp(2.5rem,6vw,5rem)]">
          <ol ref={track} className="rail-track wrap">
            {steps.map((step) => (
              <li key={step.n} className="rail-step">
                <span className="display block text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.8] text-lilac">{step.n}</span>
                <h3 className="display t-md mt-5">{step.title}</h3>
                <p className="mute mt-2 max-w-[22rem]">{step.body}</p>
                <p className="mt-4 font-semibold text-sun">{step.term}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
