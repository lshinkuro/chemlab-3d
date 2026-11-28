import { describe, expect, it } from 'vitest'
import { chemicals, emptyContainer, liquidColor, pour } from './reactionEngine'
import { colorName } from './colorName'

describe('colorName', () => {
  it('names the colours the lab actually shows', () => {
    expect(colorName('#ff4fa3')).toBe('merah muda')
    expect(colorName(chemicals.CuSO4.color!)).toBe('biru')
    expect(colorName('#f5c518')).toBe('kuning keemasan')
    expect(colorName(liquidColor(pour(emptyContainer(), 'H2O').container))).toBe('bening/biru sangat muda')
    expect(colorName('#8b0a1a')).toBe('merah tua')
  })
})
