import PageHead from '../components/PageHead.jsx'
import Picture from '../components/Picture.jsx'
import CtaBand from '../components/CtaBand.jsx'
import BrandTile from '../components/BrandTile.jsx'
import ArrowLink from '../components/ArrowLink.jsx'
import { clients, events, brands, publishedReviews } from '../content/work.js'
import { useTitle } from '../lib/motion.js'

function Story({ story, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {story.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  )
}

function ClientText({ client }) {
  const meta = [client.kind, client.when].filter(Boolean).join(', ')
  return (
    <div>
      <h2 className="display t-lg">{client.name}</h2>
      {meta && <p className="mt-3 font-semibold">{meta}</p>}
      {client.story.length > 0 ? (
        <Story story={client.story} className="mt-3 max-w-[34rem]" />
      ) : (
        <p className="mute mt-2 max-w-[30rem]">Write-up to come.</p>
      )}
    </div>
  )
}

export default function Work() {
  useTitle('Work | Craféx Creative')
  const [first, second] = clients
  const quotes = publishedReviews()

  return (
    <>
      <PageHead
        title="Work"
        lead="The brands we have worked with since 2023, and the classes we have taught."
        tone="purple"
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]" aria-label="Clients">
        <div className="wrap">
          <article id={first.slug} className="grid items-end gap-x-8 gap-y-6 md:grid-cols-12">
            <Picture name={first.image} ratio="16 / 10" eager className="md:col-span-8" />
            <div className="md:col-span-4">
              <ClientText client={first} />
            </div>
          </article>

          <article
            id={second.slug}
            className="mt-[clamp(3.5rem,8vw,7rem)] grid items-end gap-x-8 gap-y-6 md:grid-cols-12"
          >
            <div className="order-2 md:order-1 md:col-span-4">
              <ClientText client={second} />
            </div>
            {second.image ? (
              <Picture name={second.image} ratio="16 / 10" className="order-1 md:order-2 md:col-span-8" />
            ) : (
              <div className="logo-panel cut order-1 md:order-2 md:col-span-8">
                <img src={`/logos/${second.logo}.png`} alt={`${second.name} logo`} />
              </div>
            )}
          </article>
        </div>
      </section>

      <section className="brands pb-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="every-brand">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 id="every-brand" className="display t-lg">
              Every brand we have worked with
            </h2>
            <p className="mute font-semibold">{brands.length} brands</p>
          </div>
          <ul className="brand-grid mt-[clamp(1.75rem,4vw,3rem)]">
            {brands.map((brand) => (
              <li key={brand.name}>
                <BrandTile brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-ink band" aria-labelledby="classroom">
        <div className="wrap">
          <div className="grid items-end gap-6 md:grid-cols-12">
            <h2 id="classroom" className="display t-xl md:col-span-7">
              In the classroom
            </h2>
            <p className="t-lead mute md:col-span-5">We teach what we practise. Two programmes so far, both in Lagos.</p>
          </div>
          <div className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-8 gap-y-14 md:grid-cols-2">
            {events.map((event, index) => (
              <article key={event.name} className={index === 1 ? 'md:mt-24' : ''}>
                <Picture name={event.image} ratio="4 / 3" position={index === 1 ? 'center 35%' : 'center'} />
                <h3 className="display t-md mt-6">{event.name}</h3>
                <p className="mt-2 font-semibold text-sun">
                  {event.place}, {event.when}
                </p>
                <Story story={event.story} className="mute mt-2 max-w-[34rem]" />
                <ArrowLink to={`/gallery#${event.album}`} className="mt-6">
                  See the pictures
                </ArrowLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {quotes.length > 0 && (
        <section className="band" aria-labelledby="reviews">
          <div className="wrap">
            <h2 id="reviews" className="display t-xl">
              What clients say
            </h2>
            <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-x-8 gap-y-12 md:grid-cols-2">
              {quotes.map((review) => (
                <figure key={review.role}>
                  <blockquote className="t-lead">{review.quote}</blockquote>
                  <figcaption className="mt-5">
                    {review.name && <span className="block font-semibold">{review.name}</span>}
                    <span className={review.name ? 'mute block' : 'block font-semibold'}>{review.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
