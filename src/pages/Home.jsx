import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import LogoStream from '../components/LogoStream.jsx'
import ServiceList from '../components/ServiceList.jsx'
import ProcessRail from '../components/ProcessRail.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Accent from '../components/Accent.jsx'
import Button from '../components/Button.jsx'
import ArrowLink from '../components/ArrowLink.jsx'
import { clients } from '../content/work.js'
import { useTitle } from '../lib/motion.js'

export default function Home() {
  useTitle('Craféx Creative | Creativity that connects')

  return (
    <>
      <Hero />
      <LogoStream />

      <section className="band" aria-labelledby="what-we-do">
        <div className="wrap mb-[clamp(2rem,5vw,4rem)] grid items-end gap-6 md:grid-cols-12">
          <h2 id="what-we-do" className="display t-xl md:col-span-7">
            What we do
          </h2>
          <p className="t-lead mute md:col-span-5">
            Hire us for one service or for all of it, month by month or for a single project.
          </p>
        </div>
        <ServiceList />
        <p className="wrap mt-8">
          <ArrowLink to="/services">See what each service includes</ArrowLink>
        </p>
      </section>

      <section className="on-purple band" aria-labelledby="worked-with">
        <div className="wrap">
          <h2 id="worked-with" className="display t-md">
            Work we can tell you about
          </h2>
          <ul className="mt-[clamp(1.5rem,4vw,3rem)]">
            {clients.map((client) => (
              <li key={client.slug}>
                <Link to={`/work#${client.slug}`} className="client-name display t-xl">
                  <Accent className="mt-[0.1em] h-[0.66em] w-auto flex-none text-sun" />
                  <span>{client.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-[clamp(3rem,7vw,6rem)] grid items-end gap-8 md:grid-cols-12">
            <p className="t-lead md:col-span-6">
              We teach as well. In Lagos we have facilitated a social media marketing class at the FGC Skill
              Acquisition Program, and taught athletes at the United Sports of Africa Basketball Camp how to use
              social media to their advantage.
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <Button to="/work" variant="sun">
                See our work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ProcessRail />
      <CtaBand />
    </>
  )
}
