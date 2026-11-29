import katex from 'katex'
import 'katex/contrib/mhchem'
import { useEffect, useMemo, useState } from 'react'
import { chapterNo, lessons, type Question, type SectionKind } from '../data/lessons'
import { TRIVIA_CATEGORIES, type Trivia, type TriviaCategory } from '../data/trivia'
import { loadContent } from '../lib/content'
import { supabase } from '../lib/supabase'
import Equation from './Equation'

// Editors for chapters, question banks and Serba-serbi cards. They read what the site currently shows (Supabase content
// once loaded) and save straight to Supabase; RLS and the save_* functions only accept editor accounts.

const renders = (ce: string) => !katex.renderToString(`\\ce{${ce}}`, { throwOnError: false, strict: 'ignore' }).includes('katex-error')
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)
const KINDS: { id: SectionKind | 'konsep'; label: string; help: string }[] = [
  { id: 'konsep', label: 'Konsep', help: 'Satu paragraf per baris.' },
  { id: 'contoh', label: 'Contoh soal', help: 'Baris pertama = soal, baris berikutnya = langkah penyelesaian.' },
  { id: 'rangkuman', label: 'Rangkuman', help: 'Satu poin per baris.' },
  { id: 'glosarium', label: 'Glosarium', help: 'Satu istilah per baris, dengan format "Istilah: arti".' },
]
const label = (l: (typeof lessons)[number]) => `${chapterNo(l)} · ${l.title}`

function LessonPicker({ slug, onChange, extra }: { slug: string; onChange: (slug: string) => void; extra?: (l: (typeof lessons)[number]) => string }) {
  return (
    <label className="range">
      Bab
      <select value={slug} onChange={(e) => onChange(e.target.value)}>
        {lessons.map((l) => <option key={l.slug} value={l.slug}>{label(l)}{extra ? ` ${extra(l)}` : ''}</option>)}
      </select>
    </label>
  )
}

// Asks before throwing away unsaved edits when switching chapter or card.
const guardFor = (dirty: boolean) => (go: () => void) => {
  if (!dirty || confirm('Perubahan belum disimpan. Buang perubahan?')) go()
}

function move<T>(list: T[], i: number, by: number) {
  const j = i + by
  if (j < 0 || j >= list.length) return list
  const next = [...list]
  ;[next[i], next[j]] = [next[j], next[i]]
  return next
}

type SectionDraft = { title: string; text: string; ce: string; kind: SectionKind | 'konsep' }

export function LessonEditor() {
  const [slug, setSlug] = useState(lessons[0].slug)
  const lesson = lessons.find((l) => l.slug === slug)!
  const original = useMemo(
    () => ({
      title: lesson.title, emoji: lesson.emoji, hook: lesson.hook,
      sections: lesson.sections.map((s): SectionDraft => ({ title: s.title, text: s.text.join('\n'), ce: (s.ce ?? []).join('\n'), kind: s.kind ?? 'konsep' })),
    }),
    [lesson],
  )
  const [draft, setDraft] = useState(original)
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => setDraft(original), [original])
  const dirty = JSON.stringify(draft) !== JSON.stringify(original)
  const guard = guardFor(dirty)

  const problems = [
    !draft.title.trim() && 'Judul bab kosong.',
    ...draft.sections.flatMap((s, i) => [
      !s.title.trim() && `Bagian ${i + 1}: judul kosong.`,
      !lines(s.text).length && `Bagian ${i + 1}: isi kosong.`,
      s.kind === 'contoh' && lines(s.text).length < 2 && `Bagian ${i + 1}: contoh soal butuh soal dan minimal satu langkah.`,
      s.kind === 'glosarium' && lines(s.text).some((x) => !/^[^:]+: .+/.test(x)) && `Bagian ${i + 1}: setiap baris glosarium harus berformat "Istilah: arti".`,
      lines(s.ce).some((c) => !renders(c)) && `Bagian ${i + 1}: ada persamaan yang tidak bisa dirender.`,
    ]),
    !draft.sections.length && 'Bab harus punya minimal satu bagian.',
  ].filter(Boolean) as string[]

  const setSection = (i: number, patch: Partial<SectionDraft>) => setDraft({ ...draft, sections: draft.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
  const save = async () => {
    setSaving(true)
    const { error } = await supabase!.rpc('save_lesson', {
      p_slug: slug,
      p_meta: { title: draft.title.trim(), emoji: draft.emoji.trim(), hook: draft.hook.trim() },
      p_sections: draft.sections.map((s) => ({ title: s.title.trim(), text: lines(s.text), ce: lines(s.ce), kind: s.kind })),
    })
    setSaving(false)
    setMsg(error ? `Gagal: ${error.message}` : 'Bab tersimpan ✅')
    if (!error) await loadContent()
  }

  return (
    <div className="editor-grid">
      <LessonPicker slug={slug} onChange={(s) => guard(() => (setSlug(s), setMsg('')))} />
      <p className="hint"><a href={`/materi/${slug}`} target="_blank" rel="noreferrer">Buka bab ini di tab baru ↗</a></p>
      <div className="editor-row">
        <label className="range editor-emoji">Emoji<input className="search" value={draft.emoji} onChange={(e) => setDraft({ ...draft, emoji: e.target.value })} /></label>
        <label className="range editor-grow">Judul bab<input className="search" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
      </div>
      <label className="range">Pembuka (hook)<textarea rows={2} value={draft.hook} onChange={(e) => setDraft({ ...draft, hook: e.target.value })} /></label>

      <h2>Bagian ({draft.sections.length})</h2>
      {draft.sections.map((s, i) => {
        const kind = KINDS.find((k) => k.id === s.kind)!
        return (
          <fieldset key={i} className="editor-card">
            <legend>Bagian {i + 1} · {kind.label}</legend>
            <div className="editor-row">
              <label className="range editor-grow">Judul<input className="search" value={s.title} onChange={(e) => setSection(i, { title: e.target.value })} /></label>
              <label className="range">Jenis
                <select value={s.kind} onChange={(e) => setSection(i, { kind: e.target.value as SectionDraft['kind'] })}>
                  {KINDS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}
                </select>
              </label>
            </div>
            <label className="range">Isi <small>({kind.help})</small><textarea rows={Math.min(10, Math.max(3, lines(s.text).length + 1))} value={s.text} onChange={(e) => setSection(i, { text: e.target.value })} /></label>
            <label className="range">Persamaan reaksi <small>(opsional, format mhchem, satu per baris, misalnya 2H2 + O2 -&gt; 2H2O)</small><textarea rows={2} value={s.ce} onChange={(e) => setSection(i, { ce: e.target.value })} /></label>
            {lines(s.ce).length > 0 && (
              <div className="editor-preview">
                {lines(s.ce).map((c) => (renders(c) ? <div key={c}><Equation ce={c} /></div> : <p key={c} className="why wrong">Tidak bisa dirender: {c}</p>))}
              </div>
            )}
            <div className="account-row">
              <button onClick={() => setDraft({ ...draft, sections: move(draft.sections, i, -1) })} disabled={i === 0} aria-label={`Naikkan bagian ${i + 1}`}>↑</button>
              <button onClick={() => setDraft({ ...draft, sections: move(draft.sections, i, 1) })} disabled={i === draft.sections.length - 1} aria-label={`Turunkan bagian ${i + 1}`}>↓</button>
              <button onClick={() => confirm(`Hapus bagian "${s.title}"?`) && setDraft({ ...draft, sections: draft.sections.filter((_, j) => j !== i) })}>🗑 Hapus</button>
            </div>
          </fieldset>
        )
      })}
      <div className="account-row">
        {KINDS.map((k) => (
          <button key={k.id} onClick={() => setDraft({ ...draft, sections: [...draft.sections, { title: k.id === 'konsep' ? '' : k.id === 'contoh' ? 'Contoh soal' : k.label, text: '', ce: '', kind: k.id }] })}>
            + {k.label}
          </button>
        ))}
      </div>

      <EditorSaveBar dirty={dirty} problems={problems} saving={saving} msg={msg} onSave={() => void save()} onReset={() => setDraft(original)} what="bab" />
    </div>
  )
}

function EditorSaveBar({ dirty, problems, saving, msg, onSave, onReset, what }: { dirty: boolean; problems: string[]; saving: boolean; msg: string; onSave: () => void; onReset: () => void; what: string }) {
  return (
    <div className="editor-save" aria-live="polite">
      {problems.length > 0 && <ul className="why wrong">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
      <div className="account-row">
        <button className="btn-orange" disabled={!dirty || problems.length > 0 || saving} onClick={onSave}>{saving ? 'Menyimpan…' : `💾 Simpan ${what}`}</button>
        <button disabled={!dirty || saving} onClick={onReset}>↺ Batalkan perubahan</button>
        {dirty ? <span className="hint">Ada perubahan yang belum disimpan.</span> : msg && <span className="hint">{msg}</span>}
      </div>
    </div>
  )
}

type QuestionDraft = { q: string; options: string[]; answer: number; why: string }
const blankQuestion = (): QuestionDraft => ({ q: '', options: ['', '', '', ''], answer: 0, why: '' })

export function QuizEditor() {
  const [slug, setSlug] = useState(lessons[0].slug)
  const lesson = lessons.find((l) => l.slug === slug)!
  const original = useMemo(() => lesson.quiz.map((x: Question): QuestionDraft => ({ q: x.q, options: [...x.options], answer: x.answer, why: x.why })), [lesson])
  const [draft, setDraft] = useState(original)
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => setDraft(original), [original])
  const dirty = JSON.stringify(draft) !== JSON.stringify(original)
  const guard = guardFor(dirty)

  const warnings = draft.length < 5 ? ['Bank soal sebaiknya minimal 5 soal (kuis mengambil 5 soal acak).'] : []
  const problems = [
    new Set(draft.map((y) => y.q.trim())).size !== draft.length && 'Ada dua soal dengan pertanyaan yang sama.',
    ...draft.flatMap((x, i) => {
      const opts = x.options.map((o) => o.trim())
      return [
        !x.q.trim() && `Soal ${i + 1}: pertanyaan kosong.`,
        opts.length < 2 && `Soal ${i + 1}: minimal 2 pilihan.`,
        opts.some((o) => !o) && `Soal ${i + 1}: ada pilihan yang kosong.`,
        new Set(opts).size !== opts.length && `Soal ${i + 1}: ada pilihan yang sama.`,
      ]
    }),
  ].filter(Boolean) as string[]

  const setQ = (i: number, patch: Partial<QuestionDraft>) => setDraft(draft.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const save = async () => {
    setSaving(true)
    const { error } = await supabase!.rpc('save_quiz', {
      p_slug: slug,
      p_questions: draft.map((x) => ({ q: x.q.trim(), options: x.options.map((o) => o.trim()), answer: x.answer, why: x.why.trim() })),
    })
    setSaving(false)
    setMsg(error ? `Gagal: ${error.message}` : 'Bank soal tersimpan ✅')
    if (!error) await loadContent()
  }

  return (
    <div className="editor-grid">
      <LessonPicker slug={slug} onChange={(s) => guard(() => (setSlug(s), setMsg('')))} extra={(l) => `(${l.quiz.length} soal)`} />
      <p className="hint">Tandai jawaban yang benar dengan tombol pilihan. Urutan pilihan diacak saat kuis.</p>
      {draft.map((x, i) => (
        <fieldset key={i} className="editor-card">
          <legend>Soal {i + 1}</legend>
          <label className="range">Pertanyaan<textarea rows={2} value={x.q} onChange={(e) => setQ(i, { q: e.target.value })} /></label>
          {x.options.map((o, j) => (
            <div key={j} className="editor-option">
              <input type="radio" name={`answer-${i}`} checked={x.answer === j} onChange={() => setQ(i, { answer: j })} aria-label={`Pilihan ${j + 1} adalah jawaban benar`} />
              <input className="search editor-grow" value={o} placeholder={`Pilihan ${j + 1}`} aria-label={`Soal ${i + 1}, pilihan ${j + 1}`}
                onChange={(e) => setQ(i, { options: x.options.map((y, k) => (k === j ? e.target.value : y)) })} />
              <button disabled={x.options.length <= 2} aria-label={`Hapus pilihan ${j + 1}`}
                onClick={() => setQ(i, { options: x.options.filter((_, k) => k !== j), answer: x.answer === j ? 0 : x.answer > j ? x.answer - 1 : x.answer })}>✕</button>
            </div>
          ))}
          {x.options.length < 6 && <button onClick={() => setQ(i, { options: [...x.options, ''] })}>+ Pilihan</button>}
          <label className="range">Penjelasan jawaban<textarea rows={2} value={x.why} onChange={(e) => setQ(i, { why: e.target.value })} /></label>
          <div className="account-row">
            <button onClick={() => setDraft(move(draft, i, -1))} disabled={i === 0} aria-label={`Naikkan soal ${i + 1}`}>↑</button>
            <button onClick={() => setDraft(move(draft, i, 1))} disabled={i === draft.length - 1} aria-label={`Turunkan soal ${i + 1}`}>↓</button>
            <button onClick={() => confirm(`Hapus soal ${i + 1}?`) && setDraft(draft.filter((_, k) => k !== i))}>🗑 Hapus soal</button>
          </div>
        </fieldset>
      ))}
      <button onClick={() => setDraft([...draft, blankQuestion()])}>+ Tambah soal</button>
      {warnings.map((w) => <p key={w} className="hint">⚠️ {w}</p>)}
      <EditorSaveBar dirty={dirty} problems={problems} saving={saving} msg={msg} onSave={() => void save()} onReset={() => setDraft(original)} what="bank soal" />
    </div>
  )
}

type TriviaRow = Trivia & { sort: number; published: boolean }
const NEW = '__baru__'
const blankTrivia = (sort: number): TriviaRow => ({ id: '', category: 'fakta', emoji: '💡', title: '', text: '', sort, published: true })
const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)

export function TriviaEditor() {
  // Unpublished cards are hidden from the site, so the editor reads the table itself.
  const [rows, setRows] = useState<TriviaRow[] | null>(null)
  const [id, setId] = useState<string>(NEW)
  const [draft, setDraft] = useState<TriviaRow>(blankTrivia(0))
  const [msg, setMsg] = useState('')
  const refresh = () =>
    supabase!.from('trivia').select('*').order('sort').then(({ data, error }) => (error ? setMsg(`Gagal memuat: ${error.message}`) : setRows((data ?? []) as TriviaRow[])))
  useEffect(() => void refresh(), []) // eslint-disable-line react-hooks/exhaustive-deps -- load once
  const original = rows?.find((r) => r.id === id) ?? blankTrivia((rows?.at(-1)?.sort ?? 0) + 1)
  useEffect(() => setDraft(original), [id, rows]) // eslint-disable-line react-hooks/exhaustive-deps -- reset only when the selection or data changes
  const dirty = JSON.stringify(draft) !== JSON.stringify(original)
  const guard = guardFor(dirty)
  if (!rows) return <p className="hint">{msg || 'Memuat kartu…'}</p>

  const problems = [
    !draft.title.trim() && 'Judul kosong.',
    !draft.text.trim() && 'Isi kosong.',
    draft.ce && !renders(draft.ce) && 'Persamaan tidak bisa dirender.',
  ].filter(Boolean) as string[]
  const save = async () => {
    const row = {
      ...draft,
      id: draft.id || `${slugify(draft.title)}-${Date.now().toString(36)}`,
      title: draft.title.trim(), text: draft.text.trim(), ce: draft.ce?.trim() || null, safety: draft.safety?.trim() || null,
    }
    const { error } = await supabase!.from('trivia').upsert(row)
    setMsg(error ? `Gagal: ${error.message}` : 'Kartu tersimpan ✅')
    if (error) return
    await refresh()
    setId(row.id)
    void loadContent()
  }
  const remove = async () => {
    if (!confirm(`Hapus kartu "${draft.title}" secara permanen? Pilihan lain: hilangkan centang "Tampilkan".`)) return
    const { error } = await supabase!.from('trivia').delete().eq('id', draft.id)
    setMsg(error ? `Gagal: ${error.message}` : 'Kartu dihapus')
    if (error) return
    await refresh()
    setId(NEW)
    void loadContent()
  }

  return (
    <div className="editor-grid">
      <label className="range">
        Kartu ({rows.length})
        <select value={id} onChange={(e) => guard(() => (setId(e.target.value), setMsg('')))}>
          <option value={NEW}>+ Kartu baru</option>
          {TRIVIA_CATEGORIES.map((c) => (
            <optgroup key={c.id} label={`${c.icon} ${c.label}`}>
              {rows.filter((r) => r.category === c.id).map((r) => <option key={r.id} value={r.id}>{r.published ? '' : '🙈 '}{r.emoji} {r.title}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="editor-row">
        <label className="range editor-emoji">Emoji<input className="search" value={draft.emoji} onChange={(e) => setDraft({ ...draft, emoji: e.target.value })} /></label>
        <label className="range editor-grow">Judul<input className="search" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
        <label className="range">Kategori
          <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as TriviaCategory })}>
            {TRIVIA_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
      </div>
      <label className="range">Isi<textarea rows={4} value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} /></label>
      <label className="range">Persamaan <small>(opsional, mhchem)</small><input className="search" value={draft.ce ?? ''} onChange={(e) => setDraft({ ...draft, ce: e.target.value })} /></label>
      {draft.ce && renders(draft.ce) && <div className="editor-preview"><Equation ce={draft.ce} /></div>}
      <label className="range">Catatan keamanan <small>(opsional, tampil sebagai kotak ⚠️)</small><textarea rows={2} value={draft.safety ?? ''} onChange={(e) => setDraft({ ...draft, safety: e.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={draft.published} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} /> Tampilkan di halaman Serba-serbi</label>
      <EditorSaveBar dirty={dirty} problems={problems} saving={false} msg={msg} onSave={() => void save()} onReset={() => setDraft(original)} what="kartu" />
      {id !== NEW && <button onClick={() => void remove()}>🗑 Hapus kartu</button>}
    </div>
  )
}
