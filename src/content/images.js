// Picture registry. Every picture here is the client's own (sent December 2026).
// To add one: put the file in /public/photos, add an entry with a true description in "alt",
// and leave standIn false. A picture that is NOT the client's own work (a stock photo) must be
// marked standIn: true, which prints it in purple with a visible "Stand-in photo" tag. None
// are in use now; a brand with no real photo shows its logo instead (see work.js).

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
  // Real photo from the client (20 December 2026).
  classroom: {
    src: '/photos/fgc-training.jpg',
    alt: 'Students gather around a laptop with a facilitator during a training session at the FGC Skill Acquisition Program.',
    standIn: false,
  },
  // The About page opens with the same portrait as the home page.
  about: {
    src: '/photos/hero.jpg',
    alt: 'A man in a black Craféx Creative T-shirt sits with his arms folded and looks to one side against a studio backdrop.',
    standIn: false,
  },
  // A picture from an event whose backdrop carries the Craféx name, beside "Two ways to work with us".
  services: {
    src: '/gallery/camp/camp-06.jpg',
    alt: 'A man in a United Sports of Africa T-shirt holds a basketball in front of an event backdrop that includes the Craféx Creative logo.',
    standIn: false,
  },
}
