import PageHead from '../components/PageHead.jsx'
import Picture from '../components/Picture.jsx'
import Accent from '../components/Accent.jsx'
import ProcessRail from '../components/ProcessRail.jsx'
import Faq from '../components/Faq.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { site } from '../content/site.js'
import { services, platforms, engagements, pricing, promise } from '../content/services.js'
import { faqGroups } from '../content/faqs.js'
import { useTitle } from '../lib/motion.js'

const serviceQuestions = faqGroups.filter((group) => ['Services', 'Pricing and results'].includes(group.title))

export default function Services() {
  useTitle('Services | Craféx Creative')

  return (
    <>
      <PageHead title="Services" lead={site.what} tone="sun" />

      <section aria-label="What each service includes">
        {services.map((service) => (
          <article key={service.slug} id={service.slug} className="border-t border-ink/15">
            <div className="wrap grid gap-x-8 gap-y-5 py-[clamp(2.5rem,5vw,4.5rem)] md:grid-cols-12">
              <h2 className="display t-lg md:col-span-6">{service.name}</h2>
              <div className="md:col-span-5 md:col-start-8">
                <p className="t-lead">{service.line}</p>
                <ul className="mt-6 space-y-3">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Accent className="mt-[0.28em] h-[1.05em] w-auto flex-none text-purple" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {service.note && <p className="mute t-small mt-5">{service.note}</p>}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="on-purple band" aria-labelledby="ways">
        <div className="wrap grid gap-x-8 gap-y-12 md:grid-cols-12">
          <Picture name="services" ratio="4 / 5" position="center 30%" className="md:col-span-4" />
          <div className="md:col-span-7 md:col-start-6">
            <h2 id="ways" className="display t-xl">
              Two ways to work with us
            </h2>
            <div className="mt-[clamp(2rem,5vw,4rem)] space-y-10">
              {engagements.map((way) => (
                <div key={way.name} className="grid gap-x-8 gap-y-2 sm:grid-cols-5">
                  <h3 className="display t-md sm:col-span-2">{way.name}</h3>
                  <p className="sm:col-span-3">{way.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="platforms">
        <div className="wrap">
          <h2 id="platforms" className="display t-md">
            Platforms we work on
          </h2>
          <ul className="display t-xl mt-[clamp(1.25rem,3vw,2.5rem)] flex flex-wrap items-center gap-x-[0.35em] gap-y-[0.1em]">
            {platforms.map((platform, index) => (
              <li key={platform} className="flex items-center gap-[0.35em]">
                {index > 0 && <Accent className="h-[0.62em] w-auto text-purple" />}
                <span>{platform}</span>
              </li>
            ))}
          </ul>
          <p className="t-lead mute measure mt-8">
            Which ones we recommend depends on your target audience, your business objectives and your marketing
            strategy.
          </p>
        </div>
      </section>

      <section className="on-lilac band" aria-label="Pricing and results">
        <div className="wrap grid gap-x-8 gap-y-12 md:grid-cols-2">
          <div>
            <h2 className="display t-lg">What it costs</h2>
            <p className="measure mt-5">{pricing}</p>
          </div>
          <div>
            <h2 className="display t-lg">What we will not promise</h2>
            <p className="measure mt-5">{promise}</p>
          </div>
        </div>
      </section>

      <ProcessRail />

      <section className="band" aria-labelledby="service-questions">
        <div className="wrap">
          <h2 id="service-questions" className="display t-xl mb-[clamp(2rem,5vw,4rem)]">
            Questions about services
          </h2>
          <Faq groups={serviceQuestions} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
