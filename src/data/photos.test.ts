import { describe, expect, it } from 'vitest'
import photos from './photos.json'
import { EQUIPMENT, equipmentFor } from './equipment'
import practicums from './practicums.json'

const all = [photos.elements, photos.lessons, photos.equipment, photos.stations].flatMap((g) => Object.values(g)).filter((p): p is NonNullable<typeof p> => !!p)

describe('photos', () => {
  it('covers most elements and every chapter', () => {
    expect(Object.values(photos.elements).filter(Boolean).length).toBeGreaterThanOrEqual(90)
    expect(Object.values(photos.lessons).every(Boolean)).toBe(true)
  })

  it('has a photo for every lab tool in the tour', () => {
    for (const e of EQUIPMENT) expect(photos.equipment[e.id as keyof typeof photos.equipment], e.id).toBeTruthy()
  })

  it('links every practicum tool line to a tool in the tour', () => {
    for (const p of practicums) for (const a of p.alat) expect(equipmentFor(a), a).toBeTruthy()
    expect(equipmentFor('Kalorimeter (gelas kimia terisolasi)')?.id).toBe('kalorimeter')
    expect(equipmentFor('Pipet tetes')?.id).toBe('pipet-tetes')
    expect(equipmentFor('Pipet')?.id).toBe('pipet')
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
