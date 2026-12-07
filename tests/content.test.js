import { existsSync } from 'node:fs'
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

  it('marks every picture as a stand-in with a description', () => {
    const entries = Object.values(images)
    expect(entries.length).toBeGreaterThan(0)
    for (const img of entries) {
      expect(img.standIn).toBe(true)
      expect(img.alt.length).toBeGreaterThan(10)
      expect(img.src.startsWith('/standins/')).toBe(true)
    }
  })

  it('every client and event picture key exists', () => {
    for (const item of [...clients, ...events]) {
      expect(images[item.image]).toBeDefined()
    }
  })

  it('publishes no review until the client supplies the words', () => {
    expect(reviews).toHaveLength(2)
    expect(publishedReviews()).toEqual([])
  })

  it('keeps the real contact details and no booking link yet', () => {
    expect(site.phoneE164).toBe('2349038520854')
    expect(site.phoneDisplay).toBe('+234 903 852 0854')
    expect(site.email).toBe('crafexcreative@gmail.com')
    expect(site.bookingUrl).toBe('')
    expect(site.founded).toBe(2023)
  })

  it('holds nothing left over from the old invented site', () => {
    const blob = JSON.stringify({ site, services, clients, events, reviews, team, steps, faqGroups })
    for (const ghost of ['Adeyemi', 'PayBridge', '901 234', 'Greenfield', 'NovaHomes', 'lorem']) {
      expect(blob.toLowerCase()).not.toContain(ghost.toLowerCase())
    }
  })

  it('lists all seventeen brands once each', () => {
    const names = brands.map((b) => b.name)
    expect(names).toHaveLength(17)
    expect(new Set(names).size).toBe(17)
    for (const name of [
      'Virtual Focus Accountants', 'Finnovo', 'Next Page Tutors', 'The Chef’s Table', 'Fly With Feyi',
      'TADD Events', 'Fundlush', 'GamesHut', 'Zylus Homes & Property', 'Larry Exotic Autos',
      'Regville Associates', 'The Wealth Foundation', 'Iris Express', 'Velanta Solutions',
      'United Sports of Africa', 'Parcels Nigeria', 'Two Shoes Productions',
    ]) {
      expect(names).toContain(name)
    }
  })

  it('has a file and a shape for every brand logo', () => {
    const withLogo = brands.filter((b) => b.logo)
    expect(withLogo).toHaveLength(12)
    for (const b of withLogo) {
      expect(existsSync(new URL(`../public/logos/${b.logo}.png`, import.meta.url))).toBe(true)
      expect(b.ratio).toBeGreaterThan(0)
    }
    const nameOnly = brands.filter((b) => !b.logo)
    expect(nameOnly.map((b) => b.name).sort()).toEqual(
      ['Fly With Feyi', 'Fundlush', 'GamesHut', 'Two Shoes Productions', 'United Sports of Africa'],
    )
    for (const b of nameOnly) expect(b.ratio).toBe(0)
  })

  it('carries the client’s write-ups', () => {
    for (const client of clients) expect(client.story).toHaveLength(2)
    expect(events[0].story).toHaveLength(2)
    expect(clients[2].name).toBe('Two Shoes Productions')
    const blob = JSON.stringify({ clients, events })
    expect(blob).not.toContain('Parcel Nigeria')
    expect(blob).not.toContain('�')
    expect(blob).not.toContain('  ')
  })
})
