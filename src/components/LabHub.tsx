import { lazy, Suspense, type ComponentType } from 'react'
import { reactions } from '../engine/reactionEngine'
import { useProgress } from '../stores/progressStore'
import MixingBench from './MixingBench'
import Mascot from './Mascot'
import Photo, { stationPhoto } from './Photo'
import { useT } from '../lib/i18n'

const STATIONS = {
  campur: { icon: '🧪', title: 'Meja Campur', text: `${reactions.length} reaksi: endapan, gas, busa raksasa, ular gula, kristal perak, dan lain-lain.`, tone: 'mint', page: MixingBench },
  nyala: { icon: '🌈', title: 'Uji Nyala', text: 'Bakar garam logam dan lihat warna khasnya, seperti kembang api.', tone: 'bubble', page: lazy(() => import('./stations/FlameTest')) },
  baja: { icon: '⚒️', title: 'Tanur Baja', text: 'Ubah bijih besi menjadi baja dan baja tahan karat.', tone: 'orange', page: lazy(() => import('./stations/SteelStation')) },
  koin: { icon: '🪙', title: 'Alkimia Koin', text: 'Ubah koin tembaga jadi "perak" lalu "emas". Benarkah emas?', tone: 'lemon', page: lazy(() => import('./stations/CoinStation')) },
  karbon: { icon: '💎', title: 'Ikatan Karbon', text: 'Rakit rantai karbon, gugus fungsi, intan, grafit, dan fulerena 3D.', tone: 'grape', page: lazy(() => import('./stations/CarbonStation')) },
  elektrolisis: { icon: '⚡', title: 'Elektrolisis Air', text: 'Pecah air menjadi H₂ dan O₂, lalu uji gasnya.', tone: 'sky', page: lazy(() => import('./stations/ElectrolysisStation')) },
  partikel: { icon: '🔬', title: 'Simulasi Partikel', text: 'Lihat molekul bertumbukan. Atur suhu, konsentrasi, katalis, dan tekanan, lalu amati laju dan kesetimbangan.', tone: 'grape', page: lazy(() => import('./stations/ParticleStation')) },
  minyak: { icon: '🛢️', title: 'Kilang Minyak', text: 'Pisahkan minyak mentah jadi LPG, bensin, solar, sampai aspal, lalu lakukan cracking.', tone: 'orange', page: lazy(() => import('./stations/RefineryStation')) },
  air: { icon: '💧', title: 'Penjernihan Air', text: 'Ubah air sungai keruh jadi air bersih seperti PDAM: tawas, saringan, kaporit.', tone: 'sky', page: lazy(() => import('./stations/WaterStation')) },
  volta: { icon: '🍋', title: 'Baterai Buah', text: 'Nyalakan LED dengan lemon atau kentang. Logam mana yang paling kuat?', tone: 'lemon', page: lazy(() => import('./stations/FruitBattery')) },
} as const

export default function LabHub({ station, sub }: { station?: string; sub?: string }) {
  const t = useT()
  const discovered = useProgress((s) => s.discovered)
  const s = station ? STATIONS[station as keyof typeof STATIONS] : undefined
  if (s) {
    const Page = s.page as ComponentType<{ sub?: string }> // only the mixing bench uses `sub`
    const photo = stationPhoto(station!)
    return (
      <Suspense fallback={<p className="page">Menyiapkan stasiun…</p>}>
        {station !== 'campur' && (
          <>
            <a href="/lab" className="back back-bar">{t('← Semua stasiun lab')}</a>
            <h1 className="sr-only">{t(s.title)}</h1>
          </>
        )}
        <Page sub={sub} />
        {photo && (
          <details className="ref-photo">
            <summary>{t('📷 Lihat foto aslinya')}</summary>
            <Photo photo={photo} alt={photo.alt || t(s.title)} />
          </details>
        )}
      </Suspense>
    )
  }
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t('Lab Kimia 3D')}</h1>
          <p>{t('Pilih stasiun percobaan. Semua aman, tidak ada yang benar-benar meledak.')}</p>
        </div>
        <Mascot size={90} say={`Kamu sudah menemukan ${discovered.length} dari ${reactions.length} reaksi. Ayo kumpulkan semua!`} />
      </div>
      <div className="stations">
        {Object.entries(STATIONS).map(([id, st]) => (
          <a key={id} href={`/lab/${id}`} className={`feature tone-${st.tone}`}>
            <span className="feature-icon" aria-hidden>{st.icon}</span>
            <h2>{t(st.title)}</h2>
            <p>{st.text}</p>
          </a>
        ))}
        <a href="/detektif" className="feature tone-grape">
          <span className="feature-icon" aria-hidden>🕵️</span>
          <h2>{t('Detektif Kimia')}</h2>
          <p>Pecahkan misteri: tahu berformalin, madu oplosan, ikan mati di sungai, dan emas palsu.</p>
        </a>
        <a href="/praktikum" className="feature tone-white">
          <span className="feature-icon" aria-hidden>🥼</span>
          <h2>{t('Praktikum Terpandu')}</h2>
          <p>Langkah demi langkah seperti praktikum di sekolah, lengkap dengan laporan yang bisa dicetak.</p>
        </a>
      </div>
    </div>
  )
}
