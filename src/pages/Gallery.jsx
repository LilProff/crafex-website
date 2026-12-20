import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { albums, photoCount } from '../content/gallery.js'
import { useTitle } from '../lib/motion.js'

export default function Gallery() {
  useTitle('Gallery | Craféx Creative')
  // The open picture: which album, and which place in it. null album means the viewer is closed.
  const [open, setOpen] = useState({ album: null, index: null })
  const album = albums.find((a) => a.slug === open.album)

  return (
    <>
      <PageHead
        title="Gallery"
        lead={`${photoCount} pictures from the classes we have taught and the events we have worked on.`}
        tone="sun"
      />

      {albums.map((a, albumIndex) => (
        <section
          key={a.slug}
          id={a.slug}
          aria-labelledby={`${a.slug}-title`}
          className={albumIndex === 0 ? 'pb-[clamp(3.5rem,8vw,7rem)]' : 'pb-[clamp(4.5rem,10vw,9rem)]'}
        >
          <div className="wrap">
            <div className="grid items-end gap-x-8 gap-y-3 md:grid-cols-12">
              <h2 id={`${a.slug}-title`} className="display t-lg md:col-span-7">
                {a.title}
              </h2>
              <p className="mute md:col-span-5">
                <span className="block font-semibold text-ink">
                  {a.place}, {a.when}
                </span>
                {a.intro}
              </p>
            </div>

            <ul className="gallery-grid mt-[clamp(1.75rem,4vw,3rem)]">
              {a.photos.map((p, index) => (
                <li key={p.src}>
                  <button
                    type="button"
                    className="gallery-tile cut"
                    onClick={() => setOpen({ album: a.slug, index })}
                    aria-label={`Open picture ${index + 1} of ${a.photos.length}: ${p.alt}`}
                  >
                    <img
                      src={p.thumb}
                      alt=""
                      width={p.w}
                      height={p.h}
                      loading={albumIndex === 0 && index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <Lightbox
        photos={album ? album.photos : []}
        index={album ? open.index : null}
        onClose={() => setOpen({ album: null, index: null })}
        onMove={(index) => setOpen({ album: open.album, index })}
      />

      <CtaBand />
    </>
  )
}
