// Picture registry. Every entry here is a STAND-IN stock photo (free Pexels licence),
// not Craféx's own work. To swap one: drop the real file in /public/photos, point "src"
// at it, write a true description in "alt", and set standIn to false. The yellow
// "Stand-in photo" tag disappears on its own.

const pexels = (id) => `https://www.pexels.com/photo/${id}/`

export const images = {
  hero: {
    src: '/standins/hero.jpg',
    alt: 'A woman holds up a phone beside a ring light, recording content.',
    standIn: true,
    source: pexels(17794190),
  },
  // Real photo from the client (8 December 2026).
  usa: {
    src: '/photos/usa-camp.jpg',
    alt: 'Athletes, coaches and organisers of the United Sports of Africa basketball camp in a group photo on an outdoor court.',
    standIn: false,
  },
  camp: {
    src: '/standins/camp.jpg',
    alt: 'A player takes a jump shot on an outdoor basketball court.',
    standIn: true,
    source: pexels(2820902),
  },
  parcels: {
    src: '/standins/parcels.jpg',
    alt: 'Two couriers load cardboard boxes into a delivery van.',
    standIn: true,
    source: pexels(6169670),
  },
  twoshoes: {
    src: '/standins/neutral.jpg',
    // Deliberately neutral: we do not yet know what the work for this client was.
    alt: 'A hand adjusts a phone mounted on a ring-light stand.',
    standIn: true,
    source: pexels(6954103),
  },
  classroom: {
    src: '/standins/classroom.jpg',
    alt: 'A facilitator speaks to a full training room.',
    standIn: true,
    source: pexels(31820972),
  },
  studio: {
    src: '/standins/studio.jpg',
    alt: 'Two creatives plan at a desk with a notebook, a tablet and a camera.',
    standIn: true,
    source: pexels(9908663),
  },
  shoot: {
    src: '/standins/shoot.jpg',
    alt: 'A creator sets a phone on a ring-light stand before filming.',
    standIn: true,
    source: pexels(6954092),
  },
}
