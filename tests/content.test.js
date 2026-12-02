import { describe, it, expect } from 'vitest'
import { site } from '../src/content/site.js'
import { services, platforms, engagements } from '../src/content/services.js'
import { clients, events, reviews, publishedReviews } from '../src/content/work.js'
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
})
