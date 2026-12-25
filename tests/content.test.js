import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { site } from '../src/content/site.js'
import { services, platforms, engagements } from '../src/content/services.js'
import { clients, events, reviews, publishedReviews, brands } from '../src/content/work.js'
import { team } from '../src/content/team.js'
import { steps } from '../src/content/process.js'
import { faqGroups } from '../src/content/faqs.js'
import { images } from '../src/content/images.js'

describe('site content', () => {
  it('lists the six services the client named, in order', () => {
    expect(services.map((s) => s.name)).toEqual([
      'Social Media Management',
      'Content Creation and Production',
      'Digital Marketing and Strategy',
      'Creative Campaigns',
      'Brand Storytelling',
      'Social Media Strategy',
    ])
    for (const s of services) {
      expect(s.slug).toMatch(/^[a-z-]+$/)
      expect(s.line.length).toBeGreaterThan(20)
      expect(s.includes.length).toBeGreaterThan(0)
    }
  })

  it('has the five platforms and both ways of working', () => {
    expect(platforms).toEqual(['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'X'])
    expect(engagements).toHaveLength(2)
  })

  it('carries all twenty of the client questions', () => {
    const all = faqGroups.flatMap((g) => g.items)
    expect(faqGroups).toHaveLength(4)
    expect(all).toHaveLength(20)
    expect(new Set(all.map((f) => f.q)).size).toBe(20)
    for (const f of all) {
      expect(f.q.trim().endsWith('?')).toBe(true)
      expect(f.a.length).toBeGreaterThan(30)
    }
  })

  it('has four team members with initials and no stock portraits', () => {
    expect(team).toHaveLength(4)
    for (const person of team) {
      expect(person.initials).toMatch(/^[A-Z]{2}$/)
      expect(person).not.toHaveProperty('photo')
    }
  })

  it('has six steps in order', () => {
    expect(steps.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('uses only the client’s own pictures, so no "Stand-in photo" tag can show', () => {
    const entries = Object.values(images)
    expect(entries.length).toBeGreaterThan(0)
    for (const img of entries) {
      expect(img.alt.length).toBeGreaterThan(10)
      expect(img.src.startsWith('/standins/')).toBe(false)
      expect(img.standIn).toBe(false)
      expect(existsSync(new URL(`../public${img.src}`, import.meta.url))).toBe(true)
    }
  })

  it('shows the real United Sports of Africa camp photo', () => {
    expect(images.usa).toMatchObject({ src: '/photos/usa-camp.jpg', standIn: false })
  })

  it('every client and event picture key exists', () => {
    for (const item of [...clients, ...events]) {
      if (item.image) expect(images[item.image]).toBeDefined()
      else expect(existsSync(new URL(`../public/logos/${item.logo}.png`, import.meta.url))).toBe(true)
    }
  })

  it('publishes only the review the client sent, signed by role', () => {
    expect(reviews).toHaveLength(1)
    expect(publishedReviews()).toHaveLength(1)
    expect(reviews[0].role).toBe('CEO, United Sports of Africa')
    expect(JSON.stringify(reviews)).not.toContain('Parcels')
  })

  it('shows real photos for the camp and the FGC class', () => {
    expect(images.camp.standIn).toBe(false)
    expect(images.classroom.standIn).toBe(false)
  })

  it('keeps the real contact details and no booking link yet', () => {
    expect(site.phoneE164).toBe('2349038520854')
    expect(site.phoneDisplay).toBe('+234 903 852 0854')
    expect(site.email).toBe('crafexcreative@gmail.com')
    expect(site.bookingUrl).toBe('')
  })

  it('never says when Craféx started (owner, 25 December 2026)', () => {
    const files = ['../index.html']
    for (const dir of ['content', 'pages', 'components']) {
      for (const f of readdirSync(new URL(`../src/${dir}/`, import.meta.url))) files.push(`../src/${dir}/${f}`)
    }
    for (const f of files) {
      const text = readFileSync(new URL(f, import.meta.url), 'utf8')
      expect(text, f).not.toMatch(/\b2023\b|\bsince 20|how it started|\bstarted in\b|\bfounded\b|began in/i)
    }
  })

  it('holds nothing left over from the old invented site', () => {
    const blob = JSON.stringify({ site, services, clients, events, reviews, team, steps, faqGroups })
    for (const ghost of ['Adeyemi', 'PayBridge', '901 234', 'Greenfield', 'NovaHomes', 'lorem']) {
      expect(blob.toLowerCase()).not.toContain(ghost.toLowerCase())
    }
  })

  it('lists all nineteen brands once each', () => {
    const names = brands.map((b) => b.name)
    expect(names).toHaveLength(19)
    expect(new Set(names).size).toBe(19)
    for (const name of [
      'Virtual Focus Accountants', 'Finnovo', 'Next Page Tutors', 'The Chef’s Table', 'Fly With Feyi',
      'TADD Events', 'Fundlush', 'GamesHut', 'Zylus Homes & Property', 'Larry Exotic Autos',
      'Regville Associates', 'The Wealth Foundation', 'Iris Express', 'Velanta Solutions',
      'United Sports of Africa', 'Two Shoes Production',
      'Grace’s Cuisine', 'Indomie', 'Pocari Sweat',
    ]) {
      expect(names).toContain(name)
    }
  })

  it('has a file and a shape for every brand logo', () => {
    const withLogo = brands.filter((b) => b.logo)
    expect(withLogo).toHaveLength(19)
    for (const b of withLogo) {
      expect(existsSync(new URL(`../public/logos/${b.logo}.png`, import.meta.url))).toBe(true)
      expect(b.ratio).toBeGreaterThan(0)
    }
    const nameOnly = brands.filter((b) => !b.logo)
    expect(nameOnly).toEqual([])
    for (const b of nameOnly) expect(b.ratio).toBe(0)
  })

  it('carries the client’s write-ups', () => {
    for (const client of clients) expect(client.story).toHaveLength(2)
    expect(events[0].story).toHaveLength(2)
    expect(clients.map((c) => c.name)).toEqual(['United Sports of Africa', 'Two Shoes Production'])
    const blob = JSON.stringify({ clients, events, brands })
    expect(blob).not.toContain('Productions')
    expect(blob).not.toContain('Parcel Nigeria')
    expect(blob).not.toContain('�')
    expect(blob).not.toContain('  ')
  })
})
