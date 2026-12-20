// Blog posts. Each post has the same shape a content system such as Sanity would give later,
// so moving the blog there means swapping this file for a fetch, not rebuilding the pages.
//
//   slug      the web address: /blog/<slug>
//   title, tag, date (YYYY-MM-DD), excerpt
//   sample    true while a post is only here to show the blog working. The pages mark it
//             "Sample post" in the same way pictures are marked "Stand-in photo".
//             Delete the post, or set sample to false once the team has written it for real.
//   body      a list of blocks, in order:
//               { type: 'p', text }                        a paragraph
//               { type: 'h2', text }                       a heading
//               { type: 'list', items: ['...', '...'] }    bullet points
//               { type: 'steps', items: [{ title, text }] } numbered points
//
// The three posts below are general advice written to fill the blog before real posts exist.
// They make no claims about Craféx's results, clients or numbers.

export const posts = [
  {
    slug: 'posting-more-is-not-a-strategy',
    title: 'Posting more is not a strategy',
    tag: 'Strategy',
    date: '2026-12-21',
    excerpt: 'A full calendar of posts feels like progress. Here is how to tell whether it is working.',
    sample: true,
    body: [
      {
        type: 'p',
        text: 'Plenty of businesses post every day and still hear nothing back. The posting is not the problem. What is missing is a reason behind each post.',
      },
      { type: 'h2', text: 'Give every post one job' },
      {
        type: 'p',
        text: 'Before you write a caption, decide what the post is for. It might introduce your brand to someone new, help a follower trust you, or invite someone to buy. A post that tries to do all three usually does none of them well.',
      },
      { type: 'h2', text: 'Know who you are talking to' },
      {
        type: 'p',
        text: '“Everyone” is not an audience. Describe one real customer: what their day looks like, what worries them, and where they spend time online. Then write to that person.',
      },
      { type: 'h2', text: 'Look at what happened' },
      {
        type: 'list',
        items: [
          'Did people save or share the post, and not only like it?',
          'Did anyone message you or visit your page afterwards?',
          'Did it lead to a sale, a booking or an enquiry?',
        ],
      },
      {
        type: 'p',
        text: 'If the answer is no for a month, change the posts, not the number of posts.',
      },
    ],
  },
  {
    slug: 'five-questions-before-a-campaign',
    title: 'Five questions to answer before your next campaign',
    tag: 'Planning',
    date: '2026-12-21',
    excerpt: 'Most campaigns that struggle skipped one of these. Answer them first and the rest gets easier.',
    sample: true,
    body: [
      {
        type: 'p',
        text: 'A campaign is easier to plan, and easier to judge, when you can answer five plain questions before anything is designed or written.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'What do you want people to do?',
            text: 'Buy, book, follow, visit, or simply remember your name. Pick one. A campaign that asks for everything gets nothing.',
          },
          {
            title: 'Who exactly should do it?',
            text: 'Name the group as narrowly as you honestly can. “Women in Lagos planning a wedding” is easier to reach than “everyone who likes events”.',
          },
          {
            title: 'Why would they care?',
            text: 'What do they get, fix or feel? Say it in their words, not in the words of your company profile.',
          },
          {
            title: 'Where will they see it?',
            text: 'Choose the places your audience already spends time. You do not need to be on every platform.',
          },
          {
            title: 'How will you know it worked?',
            text: 'Decide before you start what counts as a good result, and when you will check. Otherwise every result can be explained away.',
          },
        ],
      },
    ],
  },
  {
    slug: 'content-worth-a-second-look',
    title: 'Content worth a second look',
    tag: 'Content',
    date: '2026-12-21',
    excerpt: 'A short checklist for deciding whether a post is ready to go out.',
    sample: true,
    body: [
      {
        type: 'p',
        text: 'People scroll fast. A post has about a second to earn a pause. These questions help you check yours before you publish.',
      },
      { type: 'h2', text: 'The checklist' },
      {
        type: 'list',
        items: [
          'Does the first second give a reason to stay?',
          'Is it clear who the post is for?',
          'Does it look and sound like your brand, and not like everyone else’s?',
          'Does it ask for one thing, and make that thing easy?',
          'Would you stop for it yourself?',
        ],
      },
      { type: 'h2', text: 'You do not need a big camera' },
      {
        type: 'p',
        text: 'A phone is enough if the light is good, the shot is steady and the sound is clear. Most of what makes content feel professional is care, not equipment.',
      },
      { type: 'h2', text: 'Keep what works' },
      {
        type: 'p',
        text: 'When a post does well, note what it had: the opening, the format, the topic. Make more like it, then try one new thing at a time so you can see what changed.',
      },
    ],
  },
]

export const postBySlug = (slug) => posts.find((post) => post.slug === slug)

export const readingMinutes = (post) => {
  const words = post.body
    .map((block) => {
      if (block.text) return block.text
      if (block.type === 'list') return block.items.join(' ')
      return block.items.map((item) => `${item.title} ${item.text}`).join(' ')
    })
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
