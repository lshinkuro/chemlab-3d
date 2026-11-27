import pubchem from './pubchem-elements.json'

// All 118 elements. Position, block and electron configuration are derived from Z; only names/masses are data.
const RAW = `H Hidrogen 1.008|He Helium 4.0026|Li Litium 6.94|Be Berilium 9.0122|B Boron 10.81|C Karbon 12.011|N Nitrogen 14.007|O Oksigen 15.999|F Fluorin 18.998|Ne Neon 20.180|Na Natrium 22.990|Mg Magnesium 24.305|Al Aluminium 26.982|Si Silikon 28.085|P Fosfor 30.974|S Belerang 32.06|Cl Klorin 35.45|Ar Argon 39.948|K Kalium 39.098|Ca Kalsium 40.078|Sc Skandium 44.956|Ti Titanium 47.867|V Vanadium 50.942|Cr Kromium 51.996|Mn Mangan 54.938|Fe Besi 55.845|Co Kobalt 58.933|Ni Nikel 58.693|Cu Tembaga 63.546|Zn Seng 65.38|Ga Galium 69.723|Ge Germanium 72.630|As Arsen 74.922|Se Selenium 78.971|Br Bromin 79.904|Kr Kripton 83.798|Rb Rubidium 85.468|Sr Stronsium 87.62|Y Itrium 88.906|Zr Zirkonium 91.224|Nb Niobium 92.906|Mo Molibdenum 95.95|Tc Teknesium 98|Ru Rutenium 101.07|Rh Rodium 102.91|Pd Paladium 106.42|Ag Perak 107.87|Cd Kadmium 112.41|In Indium 114.82|Sn Timah 118.71|Sb Antimon 121.76|Te Telurium 127.60|I Iodin 126.90|Xe Xenon 131.29|Cs Sesium 132.91|Ba Barium 137.33|La Lantanum 138.91|Ce Serium 140.12|Pr Praseodimium 140.91|Nd Neodimium 144.24|Pm Prometium 145|Sm Samarium 150.36|Eu Europium 151.96|Gd Gadolinium 157.25|Tb Terbium 158.93|Dy Disprosium 162.50|Ho Holmium 164.93|Er Erbium 167.26|Tm Tulium 168.93|Yb Iterbium 173.05|Lu Lutesium 174.97|Hf Hafnium 178.49|Ta Tantalum 180.95|W Wolfram 183.84|Re Renium 186.21|Os Osmium 190.23|Ir Iridium 192.22|Pt Platina 195.08|Au Emas 196.97|Hg Raksa 200.59|Tl Talium 204.38|Pb Timbal 207.2|Bi Bismut 208.98|Po Polonium 209|At Astatin 210|Rn Radon 222|Fr Fransium 223|Ra Radium 226|Ac Aktinium 227|Th Torium 232.04|Pa Protaktinium 231.04|U Uranium 238.03|Np Neptunium 237|Pu Plutonium 244|Am Amerisium 243|Cm Kurium 247|Bk Berkelium 247|Cf Kalifornium 251|Es Einsteinium 252|Fm Fermium 257|Md Mendelevium 258|No Nobelium 259|Lr Lawrensium 266|Rf Rutherfordium 267|Db Dubnium 268|Sg Seaborgium 269|Bh Bohrium 270|Hs Hasium 269|Mt Meitnerium 278|Ds Darmstadtium 281|Rg Roentgenium 282|Cn Kopernisium 285|Nh Nihonium 286|Fl Flerovium 289|Mc Moskovium 290|Lv Livermorium 293|Ts Tenesin 294|Og Oganeson 294`

export type Category =
  | 'alkali' | 'alkali-tanah' | 'transisi' | 'pasca-transisi' | 'metaloid'
  | 'nonlogam' | 'halogen' | 'gas-mulia' | 'lantanida' | 'aktinida'

export const CATEGORY_LABEL: Record<Category, string> = {
  alkali: 'Logam alkali', 'alkali-tanah': 'Logam alkali tanah', transisi: 'Logam transisi',
  'pasca-transisi': 'Logam pasca-transisi', metaloid: 'Metaloid', nonlogam: 'Nonlogam',
  halogen: 'Halogen', 'gas-mulia': 'Gas mulia', lantanida: 'Lantanida', aktinida: 'Aktinida',
}

const GROUPS: [Category, number[]][] = [
  ['alkali', [3, 11, 19, 37, 55, 87]],
  ['alkali-tanah', [4, 12, 20, 38, 56, 88]],
  ['pasca-transisi', [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116]],
  ['metaloid', [5, 14, 32, 33, 51, 52]],
  ['halogen', [9, 17, 35, 53, 85, 117]],
  ['gas-mulia', [2, 10, 18, 36, 54, 86, 118]],
  ['nonlogam', [1, 6, 7, 8, 15, 16, 34]],
]

function category(z: number): Category {
  if (z >= 57 && z <= 71) return 'lantanida'
  if (z >= 89 && z <= 103) return 'aktinida'
  return GROUPS.find(([, zs]) => zs.includes(z))?.[0] ?? 'transisi'
}

const PERIOD_END = [2, 10, 18, 36, 54, 86, 118]

// Grid position: row 1–7 main table, rows 9–10 for lanthanides/actinides.
function position(z: number): { period: number; group: number | null; row: number; col: number } {
  const period = PERIOD_END.findIndex((end) => z <= end) + 1
  const offset = z - (period === 1 ? 1 : PERIOD_END[period - 2] + 1)
  if (period === 1) return { period, group: z === 1 ? 1 : 18, row: 1, col: z === 1 ? 1 : 18 }
  if (period <= 3) {
    const g = offset < 2 ? offset + 1 : offset + 10
    return { period, group: g, row: period, col: g }
  }
  if (period <= 5) return { period, group: offset + 1, row: period, col: offset + 1 }
  if (offset < 2) return { period, group: offset + 1, row: period, col: offset + 1 }
  if (offset <= 16) return { period, group: null, row: period + 3, col: offset + 1 } // f-block row
  return { period, group: offset - 13, row: period, col: offset - 13 }
}

const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p']
const CAP: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 }
const CORES: [number, string][] = [[86, 'Rn'], [54, 'Xe'], [36, 'Kr'], [18, 'Ar'], [10, 'Ne'], [2, 'He']]
// Real configurations that break the Aufbau order (tail after the noble-gas core).
const EXCEPTIONS: Record<number, string> = {
  24: '3d5 4s1', 29: '3d10 4s1', 41: '4d4 5s1', 42: '4d5 5s1', 44: '4d7 5s1', 45: '4d8 5s1', 46: '4d10',
  47: '4d10 5s1', 57: '5d1 6s2', 58: '4f1 5d1 6s2', 64: '4f7 5d1 6s2', 78: '4f14 5d9 6s1', 79: '4f14 5d10 6s1',
  89: '6d1 7s2', 90: '6d2 7s2', 91: '5f2 6d1 7s2', 92: '5f3 6d1 7s2', 93: '5f4 6d1 7s2', 96: '5f7 6d1 7s2',
}

function fill(electrons: number): [string, number][] {
  const out: [string, number][] = []
  for (const sub of ORDER) {
    if (electrons <= 0) break
    const n = Math.min(CAP[sub[1]], electrons)
    out.push([sub, n])
    electrons -= n
  }
  return out
}

export function electronConfig(z: number): { short: string; full: [string, number][] } {
  const [coreZ, core] = CORES.find(([cz]) => cz < z) ?? [0, '']
  const coreFull = fill(coreZ)
  const tail: [string, number][] = EXCEPTIONS[z]
    ? EXCEPTIONS[z].split(' ').map((t) => [t.slice(0, 2), Number(t.slice(2))])
    : fill(z).slice(coreFull.length)
  // Write subshells ordered by n (Indonesian textbooks write [Ar] 3d6 4s2).
  tail.sort((a, b) => Number(a[0][0]) - Number(b[0][0]) || 'spdf'.indexOf(a[0][1]) - 'spdf'.indexOf(b[0][1]))
  const sup = (n: number) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  const short = [core && `[${core}]`, ...tail.map(([s, n]) => s + sup(n))].filter(Boolean).join(' ')
  return { short, full: [...coreFull, ...tail] }
}

export function shellsOf(z: number): number[] {
  const shells: number[] = []
  for (const [sub, n] of electronConfig(z).full) {
    const k = Number(sub[0]) - 1
    shells[k] = (shells[k] ?? 0) + n
  }
  return Array.from(shells, (v) => v ?? 0)
}

const FACTS: Record<number, string> = {
  1: 'Unsur paling ringan dan paling melimpah di alam semesta. Bahan bakar Matahari!',
  2: 'Lebih ringan dari udara dan tidak terbakar, sehingga aman untuk balon.',
  3: 'Logam paling ringan. Jantung baterai HP dan mobil listrik.',
  6: 'Berlian dan grafit pensil sama-sama karbon murni, hanya beda susunan atomnya.',
  7: 'Menyusun 78% udara. Nitrogen cair (−196 °C) bisa membekukan bunga seketika.',
  8: 'Unsur paling melimpah di kerak Bumi dan di tubuhmu (±65% massa).',
  9: 'Unsur paling reaktif. Senyawanya ada di pasta gigi untuk menguatkan email gigi.',
  10: 'Berpendar merah-jingga terang dalam lampu reklame.',
  11: 'Logam lunak yang bisa diiris pisau dan bereaksi hebat dengan air.',
  12: 'Terbakar dengan cahaya putih menyilaukan, dipakai di kembang api.',
  13: 'Logam paling melimpah di kerak Bumi. Kaleng minuman dibuat darinya.',
  14: 'Bahan utama pasir, kaca, dan chip komputer.',
  15: 'Fosfor merah ada di kepala korek api. Juga ada di DNA dan tulang.',
  16: 'Belerang berwarna kuning banyak ditemukan di kawah gunung api, misalnya Ijen.',
  17: 'Dipakai untuk menjernihkan air kolam renang dan air PAM.',
  18: 'Gas mulia ketiga paling banyak di udara. Mengisi bola lampu pijar.',
  19: 'Banyak terdapat di pisang. Penting untuk kerja saraf dan otot.',
  20: 'Menyusun tulang, gigi, cangkang kerang, dan batu kapur.',
  26: 'Inti Bumi sebagian besar terbuat dari besi dan nikel. Ada juga di hemoglobin darah.',
  29: 'Penghantar listrik yang hebat, dipakai untuk kabel. Patung Liberty berwarna hijau karena tembaga berkarat.',
  30: 'Melapisi besi agar tidak berkarat (galvanisasi), contohnya atap seng.',
  47: 'Penghantar listrik terbaik dari semua logam.',
  50: 'Indonesia termasuk penghasil timah terbesar dunia, terutama dari Bangka Belitung.',
  53: 'Kekurangan iodin menyebabkan gondok. Karena itu garam dapur diberi iodium.',
  56: 'Memberi warna hijau pada kembang api.',
  78: 'Katalis di knalpot mobil (catalytic converter).',
  79: 'Emas tidak berkarat dan sangat mudah ditempa. 1 gram bisa ditarik menjadi kawat sepanjang ±2 km.',
  80: 'Satu-satunya logam yang cair pada suhu kamar. Uapnya beracun.',
  82: 'Dulu dipakai di bensin dan cat, kini dilarang karena beracun.',
  86: 'Gas radioaktif yang bisa terkumpul di ruang bawah tanah.',
  88: 'Ditemukan Marie & Pierre Curie. Dulu dipakai untuk cat jam yang berpendar.',
  92: 'Bahan bakar pembangkit listrik tenaga nuklir.',
  99: 'Diberi nama untuk menghormati fisikawan Albert Einstein.',
  101: 'Diberi nama untuk menghormati Dmitri Mendeleev, penyusun tabel periodik.',
  118: 'Unsur terberat yang pernah dibuat. Atomnya hanya bertahan kurang dari 1 milidetik.',
}

export type PeriodicElement = {
  z: number; symbol: string; name: string; mass: number; category: Category
  period: number; group: number | null; row: number; col: number; block: string; fact?: string
  // From PubChem (src/data/pubchem-elements.json): °C, g/cm³, pm, eV.
  en: number | null; mp: number | null; bp: number | null; density: number | null; radius: number | null
  ie: number | null; state: 'padat' | 'cair' | 'gas' | null; ox: string | null; year: number | string | null; cpk: string | null
}

export const periodic: PeriodicElement[] = RAW.split('|').map((entry, i) => {
  const [symbol, name, mass] = entry.split(' ')
  const z = i + 1
  const pos = position(z)
  const last = fill(z).at(-1)![0] // last subshell in Aufbau order
  const { z: _, ...props } = pubchem[i] as Omit<PeriodicElement, 'symbol' | 'name' | 'mass' | 'category' | 'period' | 'group' | 'row' | 'col' | 'block'>
  return { z, symbol, name, mass: Number(mass), category: category(z), ...pos, block: last[1], fact: FACTS[z], ...props }
})
