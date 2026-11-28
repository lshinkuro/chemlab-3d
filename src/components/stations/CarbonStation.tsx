import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ALLOTROPES, buildChain, PRESETS, type Molecule } from '../../engine/molecules'
import { useProgress } from '../../stores/progressStore'
import { sfx } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const CPK = { C: '#3a3a3a', H: '#f8f9fa', O: '#f03e3e', N: '#3b5bdb' }
const RADIUS = { C: 0.32, H: 0.2, O: 0.3, N: 0.3 }
const UP = new THREE.Vector3(0, 1, 0)

function BondMesh({ from, to, order, small }: { from: number[]; to: number[]; order: number; small: boolean }) {
  const { mid, quat, length, side } = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 0, 1)).normalize()
    if (side.lengthSq() < 0.1) side.set(1, 0, 0)
    return { mid: a.add(b).multiplyScalar(0.5), quat: new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), length: dir.length(), side }
  }, [from, to])
  const r = small ? 0.05 : 0.08
  const offsets = order === 1 ? [0] : order === 2 ? [-0.09, 0.09] : [-0.14, 0, 0.14]
  return (
    <>
      {offsets.map((o) => (
        <mesh key={o} position={mid.clone().addScaledVector(side, o)} quaternion={quat}>
          <cylinderGeometry args={[order > 1 ? r * 0.7 : r, order > 1 ? r * 0.7 : r, length, 10]} />
          <meshStandardMaterial color="#adb5bd" />
        </mesh>
      ))}
    </>
  )
}

function MoleculeView({ molecule, small = false }: { molecule: Molecule; small?: boolean }) {
  const group = useRef<THREE.Group>(null!)
  useFrame((_, dt) => (group.current.rotation.y += dt * 0.35))
  const scale = small ? 0.7 : 1
  return (
    <group ref={group} position={[0, 1.6, 0]} scale={small ? 0.55 : 0.75}>
      {molecule.atoms.map((a, i) => (
        <mesh key={i} position={a.pos}>
          <sphereGeometry args={[RADIUS[a.el] * scale, 20, 20]} />
          <meshStandardMaterial color={CPK[a.el]} roughness={0.35} />
        </mesh>
      ))}
      {molecule.bonds.map((b, i) => (
        <BondMesh key={i} from={molecule.atoms[b.a].pos} to={molecule.atoms[b.b].pos} order={b.order} small={small} />
      ))}
    </group>
  )
}

type Tab = 'rantai' | 'gugus' | 'alotrop'

export default function CarbonStation() {
  const [tab, setTab] = useState<Tab>('rantai')
  const [n, setN] = useState(4)
  const [order, setOrder] = useState<1 | 2 | 3>(1)
  const [pos, setPos] = useState(1)
  const [preset, setPreset] = useState(PRESETS[1].id)
  const [allo, setAllo] = useState(ALLOTROPES[0].id)
  const addTo = useProgress((s) => s.addTo)
  const built = useProgress((s) => s.molecules)

  const chain = useMemo(() => buildChain(n, n < 2 ? 1 : order, pos), [n, order, pos])
  const p = PRESETS.find((x) => x.id === preset)!
  const a = ALLOTROPES.find((x) => x.id === allo)!
  const alloMol = useMemo(() => a.build(), [a])

  const key = tab === 'rantai' ? chain.name : tab === 'gugus' ? p.id : a.id
  useEffect(() => (addTo('molecules', key, 10), sfx.click()), [key, addTo])

  const molecule = tab === 'rantai' ? chain.molecule : tab === 'gugus' ? p.molecule : alloMol

  return (
    <div className="lab">
      <aside className="panel shelf">
        <div className="seg" role="tablist" aria-label="Mode">
          {(['rantai', 'gugus', 'alotrop'] as Tab[]).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} aria-pressed={tab === t} onClick={() => setTab(t)}>
              {t === 'rantai' ? 'Rantai C' : t === 'gugus' ? 'Gugus fungsi' : 'Alotrop'}
            </button>
          ))}
        </div>

        {tab === 'rantai' && (
          <>
            <h2>Rakit hidrokarbon</h2>
            <label className="range">
              Jumlah atom C: <b>{n}</b>
              <input type="range" min={1} max={8} value={n} onChange={(e) => setN(+e.target.value)} />
            </label>
            <h3>Jenis ikatan C–C</h3>
            <div className="seg">
              {([1, 2, 3] as const).map((o) => (
                <button key={o} aria-pressed={order === o} disabled={n < 2} onClick={() => setOrder(o)}>
                  {o === 1 ? 'Tunggal' : o === 2 ? 'Rangkap 2' : 'Rangkap 3'}
                </button>
              ))}
            </div>
            {order > 1 && n > 2 && (
              <label className="range">
                Posisi ikatan rangkap: C{Math.min(pos, n - 1)}–C{Math.min(pos, n - 1) + 1}
                <input type="range" min={1} max={n - 1} value={Math.min(pos, n - 1)} onChange={(e) => setPos(+e.target.value)} />
              </label>
            )}
          </>
        )}
        {tab === 'gugus' &&
          PRESETS.map((x) => (
            <button key={x.id} className="reagent" aria-pressed={preset === x.id} onClick={() => setPreset(x.id)}>
              <span><b>{x.name}</b><small>{x.group}</small></span>
            </button>
          ))}
        {tab === 'alotrop' &&
          ALLOTROPES.map((x) => (
            <button key={x.id} className="reagent" aria-pressed={allo === x.id} onClick={() => setAllo(x.id)}>
              <span><b>{x.name}</b></span>
            </button>
          ))}
        <p className="hint">💎 Molekul dirakit: {built.length}</p>
      </aside>

      <section className="scene" aria-label="Model molekul 3D">
        <StationCanvas camera={[0, 2, 6.5]} target={[0, 1.6, 0]} bg="#e5dbff" bench={false}>
          <MoleculeView key={key} molecule={molecule} small={tab === 'alotrop'} />
        </StationCanvas>
        <div className="toolbar legend-3d">
          {Object.entries(CPK).map(([el, c]) => (
            <span key={el}><i className="chip-dot" style={{ ['--cat' as string]: c }} /> {el}</span>
          ))}
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        {tab === 'rantai' && (
          <>
            <Mascot size={80} speak say={`Atom karbon selalu membentuk 4 ikatan. Lihat bagaimana jumlah H berubah saat ikatannya jadi rangkap!`} />
            <h2>{chain.name}</h2>
            <p className="notation-sm"><Equation ce={chain.formula} /></p>
            <dl>
              <dt>Golongan</dt>
              <dd>{chain.family}</dd>
              <dt>Ikatan</dt>
              <dd>{order === 1 || n < 2 ? 'Semua tunggal (jenuh)' : order === 2 ? '1 rangkap dua (tak jenuh)' : '1 rangkap tiga (tak jenuh)'}</dd>
            </dl>
            <p className="hint">Tata nama IUPAC: awalan jumlah C (met-, et-, prop-, but-, …) + akhiran -ana / -ena / -una, plus nomor posisi ikatan rangkap yang terkecil.</p>
          </>
        )}
        {tab === 'gugus' && (
          <>
            <Mascot size={80} speak say={`${p.name}: ${p.group}`} />
            <h2>{p.name}</h2>
            <p className="notation-sm"><Equation ce={p.formula} /></p>
            <p>{p.note}</p>
          </>
        )}
        {tab === 'alotrop' && (
          <>
            <Mascot size={80} speak say="Intan dan isi pensil sama-sama karbon murni. Bedanya cuma susunan atomnya!" />
            <h2>{a.name}</h2>
            <p>{a.note}</p>
            <p className="hint">{alloMol.atoms.length} atom C · {alloMol.bonds.length} ikatan ditampilkan</p>
          </>
        )}
      </aside>
    </div>
  )
}
