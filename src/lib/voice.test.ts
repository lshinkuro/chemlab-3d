import { expect, test } from 'vitest'
import { clean } from './voice'

test('narration text drops emoji and reads subscripts and arrows', () => {
  expect(clean('🧪 Tuang H₂O₂ → H₂O + O₂ ✅')).toBe('Tuang H2O2 menjadi H2O + O2')
})
