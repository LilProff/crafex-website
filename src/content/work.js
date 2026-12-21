// Clients, brands, events and reviews named by the client. Nothing here is invented.
// Write-ups are the client's own words (from "Crafex Website .docx", 7 December 2026), with only
// typing slips fixed. An empty `story` shows "Write-up to come" on the Work page.

export const clients = [
  {
    slug: 'united-sports-of-africa',
    name: 'United Sports of Africa',
    kind: 'Basketball camp',
    when: '2025 and 2026',
    story: [
      'While a good brand will have an online profile, it also requires a defined brand personality and an appropriate strategy that appeals to the correct market. We enhanced the brand profile of United Sports of Africa using social media, brand and event packaging. We aimed to produce a unified brand experience which effectively conveyed the brand vision and increased awareness and engagement with the brand’s work and projects.',
      'Alongside the social media management, we analysed how the brand should portray itself. Ensuring that its digital, visual and event-based profiles were all aligned, we analysed, developed and presented the brand in order to create a distinctive brand which could engage with and develop better links with its target audience and effectively convey its added benefits.',
    ],
    image: 'usa',
  },
  {
    slug: 'two-shoes-production',
    name: 'Two Shoes Production',
    kind: '',
    when: '',
    story: [
      'Every great film includes a story and how this is told can be key. Throughout the project, we produced interesting content for Two Shoes Production which reflected the film and enabled the brand to further tell its story to its target market.',
      'We analysed the creative nature of the project, and then developed content to successfully tell the brand’s vision. It was essential that this content was both interesting and allowed for a connection with the target audience.',
    ],
    // No picture of this work yet, so the page shows the brand's logo (not a stock photo).
    logo: 'two-shoes-production',
  },
]

// Every brand Craféx has worked with (owner confirmed 17 on 7 December 2026; Graces Cuisine,
// Indomie and Pocari Sweat added from the owner's logo files on 8 December 2026; the client confirmed
// Indomie and Pocari Sweat, and the spelling "Grace’s Cuisine", on 20 December 2026).
// `logo` is a file name in public/logos/ ('' until the client sends one, and the name shows instead).
// `ratio` is the logo's width divided by its height, as printed by scripts/make-logo.py.
// Names without a logo are spread out so they don't bunch together in the moving row.
export const brands = [
  { name: 'Indomie', logo: 'indomie', ratio: 1.29 },
  { name: 'Virtual Focus Accountants', logo: 'virtual-focus-accountants', ratio: 2.49 },
  { name: 'Finnovo', logo: 'finnovo', ratio: 3.83 },
  { name: 'Fly With Feyi', logo: 'fly-with-feyi', ratio: 1.04 },
  { name: 'Pocari Sweat', logo: 'pocari-sweat', ratio: 1.7 },
  { name: 'Next Page Tutors', logo: 'next-page-tutors', ratio: 5.79 },
  { name: 'The Chef’s Table', logo: 'the-chefs-table', ratio: 1.41 },
  { name: 'United Sports of Africa', logo: 'united-sports-of-africa', ratio: 1.46 },
  { name: 'TADD Events', logo: 'tadd-events', ratio: 2.0 },
  { name: 'Grace’s Cuisine', logo: 'graces-cuisine', ratio: 1.0 },
  { name: 'Zylus Homes & Property', logo: 'zylus-homes-property', ratio: 0.95 },
  { name: 'Fundlush', logo: 'fundlush', ratio: 0.96 },
  { name: 'Larry Exotic Autos', logo: 'larry-exotic-autos', ratio: 2.66 },
  { name: 'GamesHut', logo: 'gameshut', ratio: 1.55 },
  { name: 'The Wealth Foundation', logo: 'the-wealth-foundation', ratio: 3.01 },
  { name: 'Iris Express', logo: 'iris-express', ratio: 2.12 },
  { name: 'Two Shoes Production', logo: 'two-shoes-production', ratio: 1.0 },
  { name: 'Regville Associates', logo: 'regville-associates', ratio: 3.83 },
  { name: 'Velanta Solutions', logo: 'velanta-solutions', ratio: 1.64 },
]

export const events = [
  {
    name: 'FGC Skill Acquisition Program',
    album: 'fgc',
    when: '2026',
    place: 'Lagos',
    story: [
      'We believe that knowledge can be further enhanced when it is disseminated. In order to provide students with hands-on digital knowledge, we have therefore worked with the FGC Skill Acquisition Program. We ran training sessions exploring areas such as social media, content development and basic digital profiling.',
      'As well as analysing and conveying theoretical information, we introduced students to the industry by incorporating our agency experience to explain how digital marketing is actually applied. For us, working with the FGC Skill Acquisition Program was not purely about providing skills. We wished to inspire and empower the future generation and display how beneficial it can be to merge creativity with digital knowledge.',
    ],
    image: 'classroom',
  },
  {
    name: 'United Sports of Africa Basketball Camp',
    album: 'basketball-camp',
    when: '2025 and 2026',
    place: 'Lagos',
    story: ['We taught athletes how to use social media to their advantage.'],
    image: 'camp',
  },
]

// A review appears on the site only once its quote is filled in. The client sent this quote on
// 20 December 2026, signed only "CEO, United Sports of Africa", so no name is shown with it.
// Parcels Nigeria's review was removed at the client's request, and on 20 December 2026 the owner
// had Parcels Nigeria taken off the site altogether (case study, picture and logo).
export const reviews = [
  {
    name: '',
    role: 'CEO, United Sports of Africa',
    quote:
      'Working with the Craféx Creative team has been a seamless experience. Their creativity, professionalism and commitment to delivering quality stand out. They understand how to bring ideas to life and communicate a brand’s vision effectively. I’d gladly recommend them to any organisation looking to elevate its digital presence.',
  },
]

export const publishedReviews = () => reviews.filter((r) => r.quote.trim().length > 0)
