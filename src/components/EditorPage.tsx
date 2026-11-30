import katex from 'katex'
import 'katex/contrib/mhchem'
import { useEffect, useState } from 'react'
import { lessons } from '../data/lessons'
import { isBalanced } from '../engine/formula'
import { reactions, type Reaction } from '../engine/reactionEngine'
import { loadContent } from '../lib/content'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/sync'
import { LessonEditor, QuizEditor, TriviaEditor } from './ContentEditors'
import Equation from './Equation'

// Content team only (profiles.role = 'editor'); RLS enforces the same rule on the server.
type Tab = 'materi' | 'soal' | 'serba-serbi' | 'reaksi' | 'review' | 'saran' | 'error'

const renders = (ce: string) => !katex.renderToString(`\\ce{${ce}}`, { throwOnError: false, strict: 'ignore' }).includes('katex-error')

function ReactionEditor() {
  const [id, setId] = useState(reactions[0]?.id)
  const r = reactions.find((x) => x.id === id)!
  const [draft, setDraft] = useState<Reaction>(r)
  const [msg, setMsg] = useState('')
  useEffect(() => setDraft(r), [r])
  const okEq = renders(draft.equation)
  const balanced = draft.noBalance || isBalanced(draft)
  const save = async () => {
    const { error } = await supabase!.from('reactions').update({
      name: draft.name, equation: draft.equation, explanation: draft.explanation, delta_h: draft.deltaH,
      rarity: draft.rarity, source: draft.source ?? null, simplified: !!draft.simplified,
    }).eq('id', draft.id)
    setMsg(error ? `Gagal: ${error.message}` : 'Tersimpan ✅')
    if (!error) void loadContent()
  }
  const field = (k: keyof Reaction, label: string, rows = 1) => (
    <label className="range">
      {label}
      {rows > 1 ? (
        <textarea rows={rows} value={String(draft[k] ?? '')} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
      ) : (
        <input className="search" value={String(draft[k] ?? '')} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
      )}
    </label>
  )
  return (
    <div className="editor-grid">
      <label className="range">
        Reaksi
        <select value={id} onChange={(e) => setId(e.target.value)}>
          {reactions.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </label>
      {field('name', 'Nama')}
      {field('equation', 'Persamaan (format mhchem)')}
      <div className="ce">{okEq ? <Equation ce={draft.equation} /> : <span className="why wrong">Persamaan tidak bisa dirender</span>}</div>
      <p className={balanced ? 'observe' : 'why wrong'}>{balanced ? '✅ Reaktan & produk setara' : '❌ Jumlah atom reaktan dan produk tidak sama (cek data reaktan/produk)'}</p>
      {field('explanation', 'Penjelasan', 4)}
      <label className="range">
        ΔH (kJ, kosongkan jika tidak diketahui)
        <input className="search" type="number" step="0.1" value={draft.deltaH ?? ''} onChange={(e) => setDraft({ ...draft, deltaH: e.target.value === '' ? null : Number(e.target.value) })} />
      </label>
      <label className="range">
        Kelangkaan
        <select value={draft.rarity} onChange={(e) => setDraft({ ...draft, rarity: e.target.value })}>
          {['common', 'rare', 'epic'].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      {field('source', 'Sumber (buku / database)', 2)}
      <label className="check"><input type="checkbox" checked={!!draft.simplified} onChange={(e) => setDraft({ ...draft, simplified: e.target.checked })} /> Disederhanakan</label>
      <button className="btn-orange" disabled={!okEq || !balanced} onClick={() => void save()}>Simpan reaksi</button>
      {msg && <p className="hint">{msg}</p>}
    </div>
  )
}

function ReviewEditor() {
  const [slug, setSlug] = useState(lessons[0].slug)
  const [name, setName] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [msg, setMsg] = useState('')
  const lesson = lessons.find((l) => l.slug === slug)!
  const save = async (clear = false) => {
    const { error } = await supabase!.from('lessons').update({ reviewed_by: clear ? null : name.trim(), reviewed_at: clear ? null : date }).eq('slug', slug)
    setMsg(error ? `Gagal: ${error.message}` : clear ? 'Status review dihapus' : 'Ditandai sudah direview ✅')
    if (!error) void loadContent()
  }
  return (
    <div className="editor-grid">
      <label className="range">
        Bab
        <select value={slug} onChange={(e) => setSlug(e.target.value)}>
          {lessons.map((l) => <option key={l.slug} value={l.slug}>{l.reviewedBy ? '✅' : '⏳'} Bab {l.no}: {l.title}</option>)}
        </select>
      </label>
      <p className="hint">Status sekarang: {lesson.reviewedBy ? `direview ${lesson.reviewedBy} (${lesson.reviewedAt})` : 'belum direview'}</p>
      <label className="range">Nama & jabatan reviewer<input className="search" placeholder="mis. Dra. Siti, guru kimia SMAN 1" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="range">Tanggal review<input className="search" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
      <div className="account-row">
        <button className="btn-orange" disabled={!name.trim()} onClick={() => void save()}>Tandai sudah direview</button>
        {lesson.reviewedBy && <button onClick={() => void save(true)}>Hapus status review</button>}
      </div>
      {msg && <p className="hint">{msg}</p>}
    </div>
  )
}

function ErrorLog({ table = 'client_errors', empty = 'Belum ada error tercatat 🎉' }: { table?: 'client_errors' | 'feedback'; empty?: string }) {
  const [rows, setRows] = useState<{ id: number; message: string; path: string; created_at: string; user_agent: string }[] | null>(null)
  useEffect(() => {
    supabase?.from(table).select('id, message, path, created_at, user_agent').order('created_at', { ascending: false }).limit(50).then(({ data }) => setRows(data ?? []))
  }, [table])
  if (!rows) return <p className="hint">Memuat…</p>
  if (!rows.length) return <p className="observe">{empty}</p>
  return (
    <div className="table-scroll">
      <table className="obs report-table">
        <thead><tr><th>Waktu</th><th>Halaman</th><th>Pesan</th></tr></thead>
        <tbody>
          {rows.map((r) => <tr key={r.id}><td>{r.created_at.slice(0, 16).replace('T', ' ')}</td><td>{r.path}</td><td title={r.user_agent}>{r.message}</td></tr>)}
        </tbody>
      </table>
    </div>
  )
}

export default function EditorPage() {
  const session = useAuth((s) => s.session)
  const role = useAuth((s) => s.role)
  const [tab, setTab] = useState<Tab>('materi')

  if (!session) return <div className="page"><h1>Editor Konten</h1><p>Masuk dulu lewat <a href="/profil">Profil</a>.</p></div>
  if (role === null) return <p className="page">Memeriksa akses…</p>
  if (role !== 'editor')
    return (
      <div className="page prose">
        <h1>Editor Konten</h1>
        <p>Akun ini belum punya akses editor. Pemilik proyek dapat memberi akses lewat SQL Editor Supabase:</p>
        <pre className="ce">update profiles set role = 'editor' where id = '{session.user.id}';</pre>
      </div>
    )
  return (
    <div className="page">
      <h1>Editor Konten</h1>
      <div className="seg" role="tablist" aria-label="Bagian editor">
        {([['materi', '📚 Materi'], ['soal', '📝 Soal kuis'], ['serba-serbi', '🤯 Serba-serbi'], ['reaksi', '🧪 Reaksi'], ['review', '✅ Review bab'], ['saran', '💬 Saran'], ['error', '🐞 Log error']] as [Tab, string][]).map(([t, label]) => (
          <button key={t} role="tab" aria-selected={tab === t} aria-pressed={tab === t} onClick={() => setTab(t)}>{label}</button>
        ))}
      </div>
      <section className="concept editor">
        {tab === 'materi' ? <LessonEditor /> : tab === 'soal' ? <QuizEditor /> : tab === 'serba-serbi' ? <TriviaEditor /> : tab === 'reaksi' ? <ReactionEditor /> : tab === 'review' ? <ReviewEditor /> : tab === 'saran' ? <ErrorLog key="saran" table="feedback" empty="Belum ada saran masuk." /> : <ErrorLog />}
      </section>
    </div>
  )
}
