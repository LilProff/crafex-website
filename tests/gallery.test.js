import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { albums, photoCount } from '../src/content/gallery.js'
import { events } from '../src/content/work.js'
import { navGroups } from '../src/content/nav.js'
import { images } from '../src/content/images.js'

const onDisk = (path) => existsSync(new URL(`../public${path}`, import.meta.url))

describe('gallery', () => {
  it('has a large and a small file for every photo', () => {
    for (const album of albums) {
      for (const p of album.photos) {
        expect(onDisk(p.src), p.src).toBe(true)
        expect(onDisk(p.thumb), p.thumb).toBe(true)
      }
    }
  })

  it('describes every photo and gives its size', () => {
    for (const album of albums) {
      for (const p of album.photos) {
        expect(p.alt.length, p.src).toBeGreaterThan(15)
        expect(p.w).toBeGreaterThan(0)
        expect(p.h).toBeGreaterThan(0)
      }
    }
  })

  it('lists each photo once', () => {
    const files = albums.flatMap((a) => a.photos.map((p) => p.src))
    expect(new Set(files).size).toBe(files.length)
    expect(photoCount).toBe(files.length)
  })

  it('has one album for each event, and every event points to its album', () => {
    expect(albums.map((a) => a.slug)).toEqual(events.map((e) => e.album))
    for (const album of albums) expect(images[album.cover]).toBeDefined()
  })

  it('appears in the header menu', () => {
    const group = navGroups.find((g) => g.key === 'gallery')
    expect(group.to).toBe('/gallery')
    expect(group.items).toHaveLength(albums.length)
  })

  it('shows no names in photo descriptions', () => {
    const blob = JSON.stringify(albums)
    for (const name of ['Olamide', 'Gabriel', 'Yakub', 'Abimbola', 'Mide']) expect(blob).not.toContain(name)
  })
})
