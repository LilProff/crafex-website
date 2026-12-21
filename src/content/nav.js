// What each item in the header shows when its panel opens. Built from the other content files,
// so a new service or client appears here by itself.
import { site } from './site.js'
import { services } from './services.js'
import { clients } from './work.js'
import { albums } from './gallery.js'
import { posts } from './posts.js'

export const navGroups = [
  {
    key: 'work',
    to: '/work',
    label: 'Work',
    intro: 'The brands we have worked with since 2023, and the classes we have taught.',
    cta: 'See all our work',
    layout: 'thumbs',
    items: [
      ...clients.map((client) => ({ to: `/work#${client.slug}`, title: client.name, image: client.image, logo: client.logo })),
      { to: '/work#classroom', title: 'In the classroom', image: 'classroom' },
    ],
  },
  {
    key: 'gallery',
    to: '/gallery',
    label: 'Gallery',
    intro: 'Pictures from the classes we have taught and the events we have worked on.',
    cta: 'See every picture',
    layout: 'thumbs',
    items: albums.map((album) => ({ to: `/gallery#${album.slug}`, title: album.title, image: album.cover })),
  },
  {
    key: 'blog',
    to: '/blog',
    label: 'Blog',
    intro: 'Short, practical notes on social media strategy and content.',
    cta: 'Read the blog',
    layout: 'list',
    items: posts.map((post) => ({ to: `/blog/${post.slug}`, title: post.title, line: post.tag })),
  },
  {
    key: 'services',
    to: '/services',
    label: 'Services',
    intro: 'Hire us for one service or for all of it, month by month or for a single project.',
    cta: 'See every service',
    layout: 'list',
    items: services.map((service) => ({ to: `/services#${service.slug}`, title: service.name, line: service.line })),
  },
  {
    key: 'about',
    to: '/about',
    label: 'About',
    intro: `Started in ${site.base} in ${site.founded} by ${site.founder}.`,
    cta: 'Read our story',
    layout: 'list',
    items: [
      { to: '/about#started', title: 'How it started', line: 'Why Craféx exists.' },
      { to: '/about#beliefs', title: 'What we never compromise on', line: 'Quality and precision.' },
      { to: '/about#team', title: 'The team', line: 'The four people behind Craféx.' },
      { to: '/about#where', title: 'Where we work', line: 'Ikeja, Lagos, with clients near and far.' },
    ],
  },
  {
    key: 'contact',
    to: '/contact',
    label: 'Contact',
    intro: 'The first chat is free. We typically reply within 24 hours.',
    cta: 'Start an enquiry',
    layout: 'list',
    items: [
      { to: '/contact#enquiry', title: 'Start an enquiry', line: 'Tell us about your brand and what you need.', icon: 'form' },
      { href: 'whatsapp', title: 'WhatsApp', line: site.phoneDisplay, icon: 'whatsapp' },
      { href: `mailto:${site.email}`, title: 'Email', line: site.email, icon: 'mail' },
      { to: '/contact#questions', title: 'Questions and answers', line: 'Twenty answers from the team.', icon: 'faq' },
    ],
  },
]
