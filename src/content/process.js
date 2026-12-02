// How Craféx works with a client, in order. "term" is the real booking term tied to that step.

export const steps = [
  { n: 1, title: 'First chat', body: 'A free call or meeting to understand what you need.', term: 'Free' },
  { n: 2, title: 'Proposal', body: 'We send a plan with the price and the timeline.', term: 'Custom quote' },
  { n: 3, title: 'Deposit and kick-off', body: 'You pay the deposit and we start.', term: '70% deposit' },
  { n: 4, title: 'Creating', body: 'We design, shoot or write, and share drafts with you.', term: 'Drafts shared' },
  { n: 5, title: 'Feedback', body: 'You review the work and we make the changes.', term: '2 rounds included' },
  { n: 6, title: 'Delivery', body: 'Final files are handed over, or the campaign goes live.', term: 'Handover' },
]
