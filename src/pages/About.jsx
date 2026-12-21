import PageHead from '../components/PageHead.jsx'
import Picture from '../components/Picture.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { site } from '../content/site.js'
import { team } from '../content/team.js'
import { useTitle } from '../lib/motion.js'

const tileTones = [
  { background: 'var(--purple)', color: 'var(--paper)' },
  { background: 'var(--ink)', color: 'var(--sun)' },
  { background: 'var(--lilac)', color: 'var(--ink)' },
  { background: 'var(--sun)', color: 'var(--ink)' },
]

export default function About() {
  useTitle('About | Craféx Creative')
  const [opening, ...rest] = site.story

  return (
    <>
      <PageHead title="About" lead={site.description} tone="lilac" />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="started">
        <div className="wrap grid gap-x-8 gap-y-10 md:grid-cols-12">
          <Picture name="about" ratio="4 / 5" position="center 25%" eager className="md:col-span-5" />
          <div className="self-end md:col-span-6 md:col-start-7">
            <h2 id="started" className="display t-xl">
              How it started
            </h2>
            <p className="t-lead measure mt-8">{opening}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="measure mt-5">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="on-purple band" aria-labelledby="beliefs">
        <div className="wrap">
          <h2 id="beliefs" className="display t-md">
            What we never compromise on
          </h2>
          <dl className="mt-[clamp(1.5rem,4vw,3rem)] space-y-[clamp(2rem,5vw,4rem)]">
            {site.beliefs.map((belief) => (
              <div key={belief.word} className="grid items-end gap-x-8 gap-y-3 md:grid-cols-12">
                <dt className="display t-hero md:col-span-8">{belief.word}</dt>
                <dd className="t-lead md:col-span-4 md:pb-[0.6em]">{belief.line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band" aria-labelledby="team">
        <div className="wrap">
          <h2 id="team" className="display t-xl">
            The team
          </h2>
          <ul className="mt-[clamp(2rem,5vw,4rem)] grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {team.map((person, index) => (
              <li key={person.name} className={index % 2 === 1 ? 'md:mt-16' : ''}>
                <div className="tile cut" style={tileTones[index % tileTones.length]} aria-hidden="true">
                  <span className="display text-[clamp(3rem,8vw,7rem)] leading-[0.8]">{person.initials}</span>
                </div>
                <h3 className="mt-4 text-[1.2rem] font-semibold leading-tight">{person.name}</h3>
                <p className="mute">{person.role}</p>
                {person.bio && <p className="mt-2 t-small">{person.bio}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-ink band" aria-labelledby="where">
        <div className="wrap grid items-end gap-x-8 gap-y-8 md:grid-cols-12">
          <h2 id="where" className="display t-xl md:col-span-7">
            Lagos, and wherever you are
          </h2>
          <div className="md:col-span-5">
            <p className="t-lead">
              We are based in {site.address}. We can work with businesses beyond our immediate location, subject to
              the nature of the project and production requirements. Remote collaboration is also available.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
