import { parseFormula } from '../engine/formula'

// "Setarakan reaksi" puzzles. `answer` holds the smallest whole-number coefficients (reactants, then products).
export type Puzzle = { id: string; level: 1 | 2 | 3; name: string; left: string[]; right: string[]; answer: number[] }

export const PUZZLES: Puzzle[] = [
  { id: 'air', level: 1, name: 'Pembentukan air', left: ['H2', 'O2'], right: ['H2O'], answer: [2, 1, 2] },
  { id: 'amonia', level: 1, name: 'Sintesis amonia (Haber)', left: ['N2', 'H2'], right: ['NH3'], answer: [1, 3, 2] },
  { id: 'mgo', level: 1, name: 'Magnesium terbakar', left: ['Mg', 'O2'], right: ['MgO'], answer: [2, 1, 2] },
  { id: 'nacl', level: 1, name: 'Natrium + klorin', left: ['Na', 'Cl2'], right: ['NaCl'], answer: [2, 1, 2] },
  { id: 'h2o2', level: 1, name: 'Penguraian hidrogen peroksida', left: ['H2O2'], right: ['H2O', 'O2'], answer: [2, 2, 1] },
  { id: 'hcl', level: 1, name: 'Hidrogen + klorin', left: ['H2', 'Cl2'], right: ['HCl'], answer: [1, 1, 2] },
  { id: 'caco3', level: 1, name: 'Kalsinasi batu kapur', left: ['CaCO3'], right: ['CaO', 'CO2'], answer: [1, 1, 1] },
  { id: 'na-air', level: 2, name: 'Natrium + air', left: ['Na', 'H2O'], right: ['NaOH', 'H2'], answer: [2, 2, 2, 1] },
  { id: 'metana', level: 2, name: 'Pembakaran metana (gas LPG/kompor)', left: ['CH4', 'O2'], right: ['CO2', 'H2O'], answer: [1, 2, 1, 2] },
  { id: 'netral', level: 2, name: 'Netralisasi asam sulfat', left: ['H2SO4', 'NaOH'], right: ['Na2SO4', 'H2O'], answer: [1, 2, 1, 2] },
  { id: 'zn-hcl', level: 2, name: 'Seng + asam klorida', left: ['Zn', 'HCl'], right: ['ZnCl2', 'H2'], answer: [1, 2, 1, 1] },
  { id: 'karat', level: 2, name: 'Besi berkarat', left: ['Fe', 'O2'], right: ['Fe2O3'], answer: [4, 3, 2] },
  { id: 'al-o2', level: 2, name: 'Aluminium teroksidasi', left: ['Al', 'O2'], right: ['Al2O3'], answer: [4, 3, 2] },
  { id: 'pualam', level: 2, name: 'Pualam + asam klorida', left: ['CaCO3', 'HCl'], right: ['CaCl2', 'H2O', 'CO2'], answer: [1, 2, 1, 1, 1] },
  { id: 'kclo3', level: 2, name: 'Penguraian kalium klorat', left: ['KClO3'], right: ['KCl', 'O2'], answer: [2, 2, 3] },
  { id: 'agno3', level: 2, name: 'Tembaga + perak nitrat', left: ['Cu', 'AgNO3'], right: ['Cu(NO3)2', 'Ag'], answer: [1, 2, 1, 2] },
  { id: 'propana', level: 3, name: 'Pembakaran propana (elpiji)', left: ['C3H8', 'O2'], right: ['CO2', 'H2O'], answer: [1, 5, 3, 4] },
  { id: 'etanol', level: 3, name: 'Pembakaran etanol', left: ['C2H5OH', 'O2'], right: ['CO2', 'H2O'], answer: [1, 3, 2, 3] },
  { id: 'glukosa', level: 3, name: 'Respirasi glukosa', left: ['C6H12O6', 'O2'], right: ['CO2', 'H2O'], answer: [1, 6, 6, 6] },
  { id: 'fotosintesis', level: 3, name: 'Fotosintesis', left: ['CO2', 'H2O'], right: ['C6H12O6', 'O2'], answer: [6, 6, 1, 6] },
  { id: 'termit', level: 3, name: 'Reaksi termit', left: ['Al', 'Fe2O3'], right: ['Al2O3', 'Fe'], answer: [2, 1, 1, 2] },
  { id: 'butana', level: 3, name: 'Pembakaran butana (korek gas)', left: ['C4H10', 'O2'], right: ['CO2', 'H2O'], answer: [2, 13, 8, 10] },
  { id: 'tanur', level: 3, name: 'Tanur tinggi: bijih besi + CO', left: ['Fe2O3', 'CO'], right: ['Fe', 'CO2'], answer: [1, 3, 2, 3] },
  { id: 'oktana', level: 3, name: 'Pembakaran oktana (bensin)', left: ['C8H18', 'O2'], right: ['CO2', 'H2O'], answer: [2, 25, 16, 18] },
  { id: 'cu-hno3', level: 3, name: 'Tembaga + asam nitrat encer', left: ['Cu', 'HNO3'], right: ['Cu(NO3)2', 'NO', 'H2O'], answer: [3, 8, 3, 2, 4] },
]

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

// Atom counts per side for the given coefficients.
export function tally(p: Puzzle, coefs: number[]) {
  const side = (formulas: string[], offset: number) => {
    const atoms: Record<string, number> = {}
    formulas.forEach((f, i) => {
      for (const [el, n] of Object.entries(parseFormula(f))) atoms[el] = (atoms[el] ?? 0) + n * coefs[offset + i]
    })
    return atoms
  }
  return { left: side(p.left, 0), right: side(p.right, p.left.length) }
}

export function check(p: Puzzle, coefs: number[]): 'benar' | 'sederhanakan' | 'salah' {
  if (coefs.some((c) => !Number.isInteger(c) || c < 1)) return 'salah'
  const { left, right } = tally(p, coefs)
  if (Object.keys({ ...left, ...right }).some((el) => left[el] !== right[el])) return 'salah'
  return coefs.reduce(gcd) === 1 ? 'benar' : 'sederhanakan'
}
