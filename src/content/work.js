// Clients, events and reviews named by the client. Nothing here is invented.
// "note" stays empty until the client sends a write-up; the page then shows "Write-up to come".

export const clients = [
  {
    slug: 'united-sports-of-africa',
    name: 'United Sports of Africa',
    kind: 'Basketball camp',
    when: '2025 and 2026',
    note: 'We taught the camp’s athletes how to use social media to their advantage.',
    image: 'usa',
  },
  {
    slug: 'parcels-nigeria',
    name: 'Parcels Nigeria',
    kind: '',
    when: '',
    note: '',
    image: 'parcels',
  },
  {
    slug: 'two-shoes-production',
    name: 'Two Shoes Production',
    kind: '',
    when: '',
    note: '',
    image: 'twoshoes',
  },
]

export const events = [
  {
    name: 'FGC Skill Acquisition Program',
    when: '2026',
    place: 'Lagos',
    what: 'We facilitated a social media marketing class.',
    image: 'classroom',
  },
  {
    name: 'United Sports of Africa Basketball Camp',
    when: '2025 and 2026',
    place: 'Lagos',
    what: 'We taught athletes how to use social media to their advantage.',
    image: 'camp',
  },
]

// A review appears on the site only once its quote is filled in.
export const reviews = [
  { name: 'Olanrewaju Olamuyiwa', role: 'CEO, United Sports of Africa', quote: '' },
  { name: 'Tolulope Oguntade', role: 'CEO, Parcels Nigeria Limited', quote: '' },
]

export const publishedReviews = () => reviews.filter((r) => r.quote.trim().length > 0)
