// Molecule geometry: heavy atoms are placed by hand or by the chain builder, hydrogens are added from valence.
export type Atom = { el: 'C' | 'H' | 'O' | 'N'; pos: [number, number, number] }
export type Bond = { a: number; b: number; order: 1 | 2 | 3 }
export type Molecule = { atoms: Atom[]; bonds: Bond[] }

const VALENCE = { C: 4, O: 2, N: 3, H: 1 }
const sub = (a: number[], b: number[]) => a.map((v, i) => v - b[i])
const len = (a: number[]) => Math.hypot(...a)
const norm = (a: number[]) => {
  const l = len(a) || 1
  return a.map((v) => v / l)
}
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

const TETRA = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(norm)

// Fill free valences with H, spread in a cone pointing away from existing neighbours.
export function addHydrogens(m: Molecule, bondLength = 1.0): Molecule {
  const atoms = [...m.atoms]
  const bonds = [...m.bonds]
  m.atoms.forEach((atom, i) => {
    const mine = m.bonds.filter((b) => b.a === i || b.b === i)
    const free = VALENCE[atom.el] - mine.reduce((s, b) => s + b.order, 0)
    if (free <= 0) return
    const dirs = mine.map((b) => norm(sub(m.atoms[b.a === i ? b.b : b.a].pos, atom.pos)))
    let out: number[][]
    if (!dirs.length) out = TETRA.slice(0, free)
    else {
      const sum = dirs.reduce((s, d) => s.map((v, k) => v + d[k]), [0, 0, 0])
      const away = len(sum) < 1e-3 ? norm(cross(dirs[0], [0, 0, 1])) : norm(sum.map((v) => -v))
      const p1 = norm(len(cross(away, [0, 0, 1])) > 0.1 ? cross(away, [0, 0, 1]) : cross(away, [0, 1, 0]))
      const p2 = cross(away, p1)
      const spread = free === 1 ? 0 : free === 2 && dirs.length === 2 ? 0.95 : 1.15 // radians from `away`
      out = Array.from({ length: free }, (_, k) => {
        const phi = (k / free) * Math.PI * 2 + Math.PI / 2
        return away.map((v, j) => v * Math.cos(spread) + (p1[j] * Math.cos(phi) + p2[j] * Math.sin(phi)) * Math.sin(spread))
      })
    }
    for (const d of out) {
      atoms.push({ el: 'H', pos: atom.pos.map((v, k) => v + d[k] * bondLength) as Atom['pos'] })
      bonds.push({ a: i, b: atoms.length - 1, order: 1 })
    }
  })
  return { atoms, bonds }
}

const PREFIX = ['met', 'et', 'prop', 'but', 'pent', 'heks', 'hept', 'okt']

// Straight-chain hydrocarbon with at most one multiple bond, between carbon `pos` and `pos + 1`.
export function buildChain(n: number, order: 1 | 2 | 3, pos: number): { molecule: Molecule; name: string; formula: string; family: string } {
  if (n < 2) order = 1
  pos = Math.min(Math.max(1, pos), n - 1)
  pos = Math.min(pos, n - pos) // IUPAC: lowest locant
  const atoms: Atom[] = Array.from({ length: n }, (_, i) => ({ el: 'C', pos: [i * 1.3 - (n - 1) * 0.65, i % 2 ? 0.75 : 0, 0] }))
  const bonds: Bond[] = Array.from({ length: n - 1 }, (_, i) => ({ a: i, b: i + 1, order: (i === pos - 1 ? order : 1) as Bond['order'] }))
  const molecule = addHydrogens({ atoms, bonds })
  const h = 2 * n + 2 - 2 * (order - 1)
  const suffix = order === 1 ? 'ana' : order === 2 ? 'ena' : 'una'
  const name = (order > 1 && n > 3 ? `${pos}-` : '') + PREFIX[n - 1] + suffix
  const n1 = (k: number) => (k === 1 ? '' : String(k))
  const family = order === 1 ? 'Alkana (CₙH₂ₙ₊₂)' : order === 2 ? 'Alkena (CₙH₂ₙ)' : 'Alkuna (CₙH₂ₙ₋₂)'
  return { molecule, name, formula: `C${n1(n)}H${h}`, family }
}

function heavy(spec: [Atom['el'], number, number][], bonds: [number, number, 1 | 2 | 3][]): Molecule {
  return addHydrogens({ atoms: spec.map(([el, x, y]) => ({ el, pos: [x, y, 0] })), bonds: bonds.map(([a, b, order]) => ({ a, b, order })) })
}

const ring = Array.from({ length: 6 }, (_, i) => ['C', Math.cos((i * Math.PI) / 3) * 1.4, Math.sin((i * Math.PI) / 3) * 1.4] as ['C', number, number])

export const PRESETS: { id: string; name: string; formula: string; group: string; note: string; molecule: Molecule }[] = [
  { id: 'metana', name: 'Metana', formula: 'CH4', group: 'Alkana', note: 'Gas utama penyusun gas alam (LNG) dan biogas. Bentuk tetrahedral 109,5°.', molecule: heavy([['C', 0, 0]], []) },
  { id: 'etanol', name: 'Etanol', formula: 'C2H5OH', group: 'Alkohol (–OH)', note: 'Alkohol pada hand sanitizer dan bahan bakar bioetanol.', molecule: heavy([['C', 0, 0], ['C', 1.3, 0.75], ['O', 2.6, 0]], [[0, 1, 1], [1, 2, 1]]) },
  { id: 'asam-asetat', name: 'Asam asetat', formula: 'CH3COOH', group: 'Asam karboksilat (–COOH)', note: 'Asam pada cuka dapur (±5%).', molecule: heavy([['C', 0, 0], ['C', 1.3, 0.75], ['O', 1.3, 2.0], ['O', 2.6, 0]], [[0, 1, 1], [1, 2, 2], [1, 3, 1]]) },
  { id: 'aseton', name: 'Aseton (propanon)', formula: 'CH3COCH3', group: 'Keton (–CO–)', note: 'Pelarut penghapus cat kuku.', molecule: heavy([['C', 0, 0], ['C', 1.3, 0.75], ['C', 2.6, 0], ['O', 1.3, 2.0]], [[0, 1, 1], [1, 2, 1], [1, 3, 2]]) },
  { id: 'etil-asetat', name: 'Etil asetat', formula: 'CH3COOC2H5', group: 'Ester (–COO–)', note: 'Ester beraroma buah. Juga dipakai sebagai pelarut lem.', molecule: heavy([['C', 0, 0], ['C', 1.3, 0.75], ['O', 1.3, 2.0], ['O', 2.6, 0], ['C', 3.9, 0.75], ['C', 5.2, 0]], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1]]) },
  { id: 'formaldehida', name: 'Formaldehida', formula: 'HCHO', group: 'Aldehid (–CHO)', note: 'Dalam air disebut formalin, pengawet mayat. Dilarang untuk makanan!', molecule: heavy([['C', 0, 0], ['O', 0, 1.25]], [[0, 1, 2]]) },
  { id: 'metilamina', name: 'Metilamina', formula: 'CH3NH2', group: 'Amina (–NH₂)', note: 'Amina sederhana berbau amis seperti ikan.', molecule: heavy([['C', 0, 0], ['N', 1.4, 0.4]], [[0, 1, 1]]) },
  { id: 'benzena', name: 'Benzena', formula: 'C6H6', group: 'Aromatik', note: 'Cincin 6 C dengan elektron terdelokalisasi (struktur Kekulé).', molecule: heavy(ring, ring.map((_, i) => [i, (i + 1) % 6, i % 2 ? 1 : 2])) },
  { id: 'co2', name: 'Karbon dioksida', formula: 'CO2', group: 'Anorganik', note: 'Linear (180°), dua ikatan rangkap C=O.', molecule: heavy([['O', -1.2, 0], ['C', 0, 0], ['O', 1.2, 0]], [[0, 1, 2], [1, 2, 2]]) },
]

const PHI = (1 + Math.sqrt(5)) / 2

// Bond every pair closer than `cut`.
function connect(atoms: Atom[], cut: number): Molecule {
  const bonds: Bond[] = []
  for (let i = 0; i < atoms.length; i++)
    for (let j = i + 1; j < atoms.length; j++) if (len(sub(atoms[i].pos, atoms[j].pos)) < cut) bonds.push({ a: i, b: j, order: 1 })
  return { atoms, bonds }
}

function evenPerms([a, b, c]: number[]) {
  return [[a, b, c], [b, c, a], [c, a, b]]
}

export function fullerene(): Molecule {
  // C60 vertices: even permutations of (0, ±1, ±3φ), (±1, ±(2+φ), ±2φ), (±φ, ±2, ±φ³).
  const pts: number[][] = []
  for (const base of [[0, 1, 3 * PHI], [1, 2 + PHI, 2 * PHI], [PHI, 2, PHI ** 3]])
    for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) {
      const p = [base[0] * sx, base[1] * sy, base[2] * sz]
      for (const q of evenPerms(p)) if (!pts.some((o) => len(sub(o, q)) < 1e-6)) pts.push(q)
    }
  return connect(pts.map((p) => ({ el: 'C', pos: p.map((v) => v * 0.6) as Atom['pos'] })), 1.3)
}

export function diamond(cells = 2): Molecule {
  const basis = [[0, 0, 0], [0, 2, 2], [2, 0, 2], [2, 2, 0], [1, 1, 1], [1, 3, 3], [3, 1, 3], [3, 3, 1]]
  const pts: number[][] = []
  for (let x = 0; x < cells; x++) for (let y = 0; y < cells; y++) for (let z = 0; z < cells; z++)
    for (const b of basis) pts.push([b[0] + 4 * x, b[1] + 4 * y, b[2] + 4 * z])
  const c = 2 * cells
  return connect(pts.map((p) => ({ el: 'C', pos: p.map((v) => (v - c) * 0.45) as Atom['pos'] })), 0.8)
}

export function graphite(layers = 3, size = 4): Molecule {
  const pts: number[][] = []
  for (let l = 0; l < layers; l++)
    for (let i = -size; i <= size; i++)
      for (let j = -size; j <= size; j++) {
        const shift = l % 2 ? 1 : 0 // AB stacking
        for (const k of [0, 1]) {
          const x = (i + j / 2) * 1.732 + (k + shift) * 0.866
          const y = j * 1.5 + (k + shift) * 0.5
          if (Math.hypot(x, y) < size * 1.3) pts.push([x, l * 2.4 - (layers - 1) * 1.2, y])
        }
      }
  return connect(pts.map((p) => ({ el: 'C', pos: p.map((v) => v * 0.55) as Atom['pos'] })), 0.6)
}

export const ALLOTROPES = [
  { id: 'intan', name: 'Intan', build: () => diamond(), note: 'Tiap C terikat ke 4 C lain secara tetrahedral (sp³), membentuk jaringan 3D yang kaku. Intan adalah zat alami terkeras dan bersifat isolator listrik.' },
  { id: 'grafit', name: 'Grafit', build: () => graphite(), note: 'Lapisan cincin heksagonal dengan C sp² (3 ikatan per atom). Antarlapisan hanya terikat gaya London yang lemah, jadi mudah bergeser. Itulah isi pensil. Elektron bebasnya membuat grafit menghantar listrik.' },
  { id: 'grafena', name: 'Grafena', build: () => graphite(1, 5), note: 'Satu lapis grafit setebal satu atom. Sekitar 200 kali lebih kuat daripada baja dan sangat konduktif (Nobel Fisika 2010).' },
  { id: 'fulerena', name: 'Fulerena C₆₀', build: () => fullerene(), note: '60 atom C membentuk bola dari 12 segi lima dan 20 segi enam, persis bola sepak (Nobel Kimia 1996).' },
]
