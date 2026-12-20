import { describe, it, expect } from 'vitest'
import { posts, postBySlug, readingMinutes, formatDate } from '../src/content/posts.js'
import { navGroups } from '../src/content/nav.js'

describe('blog', () => {
  it('gives every post what the pages need', () => {
    expect(posts.length).toBeGreaterThan(0)
    for (const post of posts) {
      expect(post.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      expect(post.title.length).toBeGreaterThan(5)
      expect(post.excerpt.length).toBeGreaterThan(20)
      expect(post.tag.length).toBeGreaterThan(2)
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(post.body.length).toBeGreaterThan(1)
    }
  })

  it('uses each web address once', () => {
    const slugs = posts.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(postBySlug(slugs[0])).toBe(posts[0])
    expect(postBySlug('no-such-post')).toBeUndefined()
  })

  it('uses only block types the page can draw', () => {
    for (const post of posts) {
      for (const block of post.body) {
        expect(['p', 'h2', 'list', 'steps']).toContain(block.type)
        if (block.type === 'list') expect(block.items.length).toBeGreaterThan(0)
        if (block.type === 'steps') {
          for (const item of block.items) {
            expect(item.title).toBeTruthy()
            expect(item.text).toBeTruthy()
          }
        }
      }
    }
  })

  it('marks sample posts, and the sample posts make no claims about clients or results', () => {
    const blob = JSON.stringify(posts)
    expect(posts.every((p) => typeof p.sample === 'boolean')).toBe(true)
    for (const word of ['Indomie', 'Pocari', 'United Sports', 'Two Shoes', 'Fundlush', '%']) {
      expect(blob).not.toContain(word)
    }
  })

  it('contains no long dashes or leftover placeholder words', () => {
    const blob = JSON.stringify(posts)
    expect(blob).not.toContain('—')
    expect(blob.toLowerCase()).not.toContain('lorem')
  })

  it('works out reading time and date', () => {
    for (const post of posts) expect(readingMinutes(post)).toBeGreaterThanOrEqual(1)
    expect(formatDate('2026-12-21')).toBe('21 December 2026')
  })

  it('appears in the header menu with one entry for each post', () => {
    const group = navGroups.find((g) => g.key === 'blog')
    expect(group.to).toBe('/blog')
    expect(group.items).toHaveLength(posts.length)
  })
})
