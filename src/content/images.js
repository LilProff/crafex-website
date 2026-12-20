// Picture registry. Every entry here is a STAND-IN stock photo (free Pexels licence),
// not Craféx's own work. To swap one: drop the real file in /public/photos, point "src"
// at it, write a true description in "alt", and set standIn to false. The yellow
// "Stand-in photo" tag disappears on its own.

const pexels = (id) => `https://www.pexels.com/photo/${id}/`

export const images = {
  // Real photo from the client (20 December 2026). The home page prints it in the brand purple.
  hero: {
    src: '/photos/hero.jpg',
    alt: 'A man in a black Craféx Creative T-shirt sits with his arms folded and looks to one side against a studio backdrop.',
    standIn: false,
    // On wide screens the page shows `wide`: the same photo with the plain studio backdrop
    // extended left and right, so the whole person is visible when the opening fills the screen.
    wide: '/photos/hero-wide.jpg',
    position: '50% 20%',
  },
  // Real photo from the client (8 December 2026).
  usa: {
    src: '/photos/usa-camp.jpg',
    alt: 'Athletes, coaches and organisers of the United Sports of Africa basketball camp in a group photo on an outdoor court.',
    standIn: false,
  },
  // Real photo from the client (20 December 2026).
  camp: {
    src: '/photos/usa-award.jpg',
    alt: 'A young camper is handed a certificate and a pair of trainers by two organisers at the United Sports of Africa basketball camp.',
    standIn: false,
  },
  twoshoes: {
    src: '/standins/neutral.jpg',
    // Deliberately neutral: we do not yet know what the work for this client was.
    alt: 'A hand adjusts a phone mounted on a ring-light stand.',
    standIn: true,
    source: pexels(6954103),
  },
  // Real photo from the client (20 December 2026).
  classroom: {
    src: '/photos/fgc-training.jpg',
    alt: 'Students gather around a laptop with a facilitator during a training session at the FGC Skill Acquisition Program.',
    standIn: false,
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
