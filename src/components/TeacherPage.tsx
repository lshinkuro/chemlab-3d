import { useCallback, useEffect, useState } from 'react'
import { hasSupabase, supabase } from '../lib/supabase'
import { useAuth } from '../lib/sync'
import Mascot from './Mascot'

type ClassRow = { id: string; name: string; code: string; teacher_id: string; created_at: string }
type Report = { user_id: string; display_name: string | null; xp: number; discoveries: number; quizzes: number; practicums: number; pre_pct: number | null; post_pct: number | null; joined_at: string }

const pct = (v: number | null) => (v === null ? '–' : `${Math.round(v)}%`)

function ClassReport({ cls }: { cls: ClassRow }) {
  const [rows, setRows] = useState<Report[] | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    supabase?.rpc('class_report', { cid: cls.id }).then(({ data, error: e }) => (e ? setError(e.message) : setRows(data as Report[])))
  }, [cls.id])

  const download = () => {
    const header = 'Nama,XP,Reaksi ditemukan,Kuis dikerjakan,Praktikum selesai,Rata-rata pre-test,Rata-rata kuis,Bergabung'
    const lines = (rows ?? []).map((r) => [r.display_name ?? '', r.xp, r.discoveries, r.quizzes, r.practicums, pct(r.pre_pct), pct(r.post_pct), r.joined_at.slice(0, 10)].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))
    const url = URL.createObjectURL(new Blob([[header, ...lines].join('\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: `rekap-${cls.name}.csv` }).click()
    URL.revokeObjectURL(url)
  }

  if (error) return <p className="why wrong">Gagal memuat rekap: {error}</p>
  if (!rows) return <p className="hint">Memuat rekap…</p>
  if (!rows.length) return <p className="hint">Belum ada siswa. Bagikan kode <b>{cls.code}</b> ke siswa: mereka gabung lewat Profil → "Gabung kelas".</p>
  return (
    <>
      <div className="table-scroll">
        <table className="obs report-table">
          <thead>
            <tr><th>Siswa</th><th>XP</th><th>Reaksi</th><th>Kuis</th><th>Praktikum</th><th>Pre-test</th><th>Kuis (rata-rata)</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.user_id}>
                <td>{r.display_name ?? 'Tanpa nama'}</td><td>{r.xp}</td><td>{r.discoveries}</td><td>{r.quizzes}</td><td>{r.practicums}</td><td>{pct(r.pre_pct)}</td><td>{pct(r.post_pct)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={download}>⬇️ Unduh rekap (CSV)</button>
    </>
  )
}

export default function TeacherPage() {
  const session = useAuth((s) => s.session)
  const [classes, setClasses] = useState<ClassRow[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(() => {
    if (!session) return
    supabase?.from('classes').select('*').eq('teacher_id', session.user.id).order('created_at').then(({ data }) => setClasses((data as ClassRow[]) ?? []))
  }, [session])
  useEffect(load, [load])

  if (!hasSupabase)
    return (
      <div className="page">
        <h1>Mode Guru</h1>
        <p>Mode Guru membutuhkan koneksi ke server. Coba lagi saat terhubung ke internet.</p>
      </div>
    )
  if (!session)
    return (
      <div className="page">
        <h1>Mode Guru</h1>
        <p>Masuk dulu lewat <a href="/profil">Profil</a> untuk membuat kelas.</p>
      </div>
    )

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Mode Guru</h1>
          <p>Buat kelas, bagikan kodenya ke siswa, lalu pantau XP, kuis, praktikum, dan kenaikan skor pre-test → kuis.</p>
        </div>
        <Mascot size={90} say="Siswa hanya terlihat di rekap setelah mereka sendiri bergabung dengan kode kelasmu." />
      </div>
      <form
        className="account-row"
        onSubmit={(e) => {
          e.preventDefault()
          setError('')
          supabase?.rpc('create_class', { class_name: name }).then(({ error: err }) => (err ? setError(err.message) : (setName(''), load())))
        }}
      >
        <input className="search" required maxLength={80} placeholder="Nama kelas, mis. XI IPA 2" value={name} onChange={(e) => setName(e.target.value)} aria-label="Nama kelas" />
        <button className="btn-orange">+ Buat kelas</button>
      </form>
      {error && <p className="why wrong">{error}</p>}
      <ul className="class-list">
        {classes.map((c) => (
          <li key={c.id} className="concept">
            <div className="class-head">
              <h2>{c.name}</h2>
              <span className="class-code" aria-label={`Kode kelas ${c.code.split('').join(' ')}`}>{c.code}</span>
              <button aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>{open === c.id ? 'Tutup rekap' : 'Lihat rekap'}</button>
              <button
                className="danger"
                onClick={() => confirm(`Hapus kelas "${c.name}"? Data siswa tidak ikut terhapus.`) && supabase?.from('classes').delete().eq('id', c.id).then(load)}
              >
                Hapus
              </button>
            </div>
            {open === c.id && <ClassReport cls={c} />}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Student side: join a class with the teacher's code.
export function JoinClass() {
  const session = useAuth((s) => s.session)
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  type Membership = { class_id: string; classes: { name: string } | null }
  const [mine, setMine] = useState<Membership[]>([])
  const load = useCallback(() => {
    supabase?.from('class_members').select('class_id, classes(name)').then(({ data }) => setMine((data as unknown as Membership[]) ?? []))
  }, [])
  useEffect(() => {
    if (session) load()
  }, [session, load])
  if (!session) return null
  return (
    <section className="concept join-class">
      <h2>🏫 Kelas</h2>
      {mine.length > 0 && (
        <ul className="joined">
          {mine.map((m) => (
            <li key={m.class_id}>
              {m.classes?.name ?? 'Kelas'}{' '}
              <button
                className="btn-small"
                onClick={() => supabase?.from('class_members').delete().eq('class_id', m.class_id).eq('user_id', session.user.id).then(load)}
              >
                Keluar
              </button>
            </li>
          ))}
        </ul>
      )}
      <form
        className="account-row"
        onSubmit={(e) => {
          e.preventDefault()
          supabase?.rpc('join_class', { join_code: code }).then(({ data, error }) => {
            setMsg(error ? error.message : `Berhasil bergabung dengan kelas "${(data as ClassRow).name}"!`)
            if (!error) (setCode(''), load())
          })
        }}
      >
        <input className="search" required maxLength={6} placeholder="Kode dari guru" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} aria-label="Kode kelas" />
        <button className="btn-orange">Gabung kelas</button>
      </form>
      {msg && <p className="hint">{msg}</p>}
      <p className="hint">Guru kelasmu bisa melihat XP, skor kuis, dan praktikummu, tetapi tidak bisa melihat emailmu. Kamu bisa keluar dari kelas kapan saja.</p>
    </section>
  )
}
