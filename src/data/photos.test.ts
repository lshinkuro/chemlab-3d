import { describe, expect, it } from 'vitest'
import photos from './photos.json'

const all = [...Object.values(photos.elements), ...Object.values(photos.lessons)].filter((p): p is NonNullable<typeof p> => !!p)

describe('photos', () => {
  it('covers most elements and every chapter', () => {
    expect(Object.values(photos.elements).filter(Boolean).length).toBeGreaterThanOrEqual(90)
    expect(Object.values(photos.lessons).every(Boolean)).toBe(true)
  })

  it('only uses freely licensed Wikimedia images with attribution', () => {
    for (const p of all) {
      expect(p.src).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//)
      expect(p.license).toMatch(/^(CC BY(-SA)? [\d.]+|CC0|Public domain|PD\b|FAL|Free Art License|GFDL)/i)
      expect(p.artist.length).toBeGreaterThan(0)
      expect(p.page).toMatch(/^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//)
    }
  })
})
