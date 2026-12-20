// Photos for the Gallery page, grouped by event. Every picture here is the client's own
// (sent December 2026). To add one: run scripts/make-photo.py, then add a line below with the
// width and height it prints and a true description of what the picture shows.
// Descriptions say only what can be seen. No names are given unless the client supplies them.
import { events } from './work.js'

const photo = (album, name, w, h, alt) => ({
  src: `/gallery/${album}/${name}.jpg`,
  thumb: `/gallery/${album}/${name}-thumb.jpg`,
  w,
  h,
  alt,
})

const fgc = events[0]
const camp = events[1]

export const albums = [
  {
    slug: 'fgc',
    title: fgc.name,
    place: fgc.place,
    when: fgc.when,
    intro: 'Training sessions on social media, content and digital skills, with students in the hall.',
    cover: 'classroom',
    photos: [
      photo('fgc', 'fgc-01', 1800, 1350, 'Students and a facilitator gather around a laptop during a training session.'),
      photo('fgc', 'fgc-02', 1800, 1350, 'A facilitator shows a laptop screen to a group of students at a long table.'),
      photo('fgc', 'fgc-06', 1350, 1800, 'A facilitator sits at a table in the training hall.'),
      photo('fgc', 'fgc-03', 1800, 1350, 'Students lean in as a facilitator works on a laptop, with the hall behind them.'),
      photo('fgc', 'fgc-04', 1800, 1350, 'The training hall filled with students working at tables, with a whiteboard in the middle.'),
      photo('fgc', 'fgc-05', 1800, 1350, 'Another view of the hall, with students at laptops and a whiteboard.'),
      photo('fgc', 'fgc-07', 1350, 1800, 'Two men shake hands in front of the programme’s backdrop.'),
      photo('fgc', 'fgc-08', 1350, 1800, 'Two men stand side by side in front of the programme’s backdrop.'),
      photo('fgc', 'fgc-09', 1800, 1350, 'The facilitator and a group of students pose together in front of the backdrop.'),
      photo('fgc', 'fgc-10', 1800, 1350, 'The same group stand in a line in front of the backdrop.'),
      photo('fgc', 'fgc-11', 1800, 1350, 'A large group photo of everyone at the programme, inside the hall.'),
    ],
  },
  {
    slug: 'basketball-camp',
    title: camp.name,
    place: camp.place,
    when: camp.when,
    intro: 'Athletes, coaches and organisers on and around the court.',
    cover: 'camp',
    photos: [
      photo('camp', 'camp-01', 1800, 1200, 'Athletes, coaches and organisers in a group photo on the outdoor court.'),
      photo('camp', 'camp-03', 1800, 1200, 'A young camper is handed a certificate and a pair of trainers by two organisers.'),
      photo('camp', 'camp-06', 1200, 1800, 'A man in a United Sports of Africa T-shirt holds a basketball in front of the event backdrop.'),
      photo('camp', 'camp-02', 1800, 1200, 'A large group of campers in blue, many holding basketballs, in front of the sponsors’ banner.'),
      photo('camp', 'camp-05', 1800, 1200, 'Two men talk on the wet basketball court.'),
      photo('camp', 'camp-04', 1800, 1200, 'A man kneels at the side of the court to tie a shoe.'),
    ],
  },
]

export const photoCount = albums.reduce((total, album) => total + album.photos.length, 0)
