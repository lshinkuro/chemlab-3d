import { useState } from 'react'
import { hasSupabase } from '../lib/supabase'
import { deleteMyAccount, exportMyData, signIn, signOut, useAuth } from '../lib/sync'

export default function AccountBox() {
  const { session, syncing } = useAuth()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | string>('idle')

  if (!hasSupabase)
    return (
      <div className="account-row">
        <p className="hint">Mode offline: progres hanya tersimpan di perangkat ini.</p>
        <button onClick={() => void exportMyData()}>⬇️ Unduh data saya</button>
      </div>
    )
  if (session)
    return (
      <div className="account">
        <span>✅ Masuk sebagai <b>{session.user.email}</b>{syncing ? ' · menyinkronkan…' : ' · progres tersinkron'}</span>
        <div className="account-row">
          <button onClick={() => void signOut()}>Keluar</button>
          <button onClick={() => void exportMyData()}>⬇️ Unduh data saya</button>
          <button
            className="danger"
            onClick={() => {
              if (!confirm('Hapus akun dan SEMUA data (XP, badge, laporan, kelas) secara permanen? Ini tidak bisa dibatalkan.')) return
              deleteMyAccount().catch((e: Error) => alert(`Gagal menghapus akun: ${e.message}`))
            }}
          >
            Hapus akun
          </button>
        </div>
      </div>
    )
  return (
    <form
      className="account"
      onSubmit={(e) => {
        e.preventDefault()
        setState('sending')
        signIn(email.trim()).then(() => setState('sent'), (err: Error) => setState(err.message))
      }}
    >
      <label htmlFor="email">Masuk supaya progresmu tersimpan di semua perangkat:</label>
      <small className="hint">Di bawah 18 tahun? Buat akun dengan sepengetahuan orang tua/wali atau guru. Lihat <a href="/privasi">Kebijakan Privasi</a>.</small>
      <div className="account-row">
        <input id="email" className="search" type="email" required placeholder="email@sekolah.id" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn-orange" disabled={state === 'sending'}>{state === 'sending' ? 'Mengirim…' : 'Kirim link masuk'}</button>
      </div>
      {state === 'sent' && <p className="observe">📬 Cek emailmu, lalu klik link masuk. Progres yang sudah ada di perangkat ini ikut tersimpan.</p>}
      {state !== 'idle' && state !== 'sending' && state !== 'sent' && <p className="why wrong">Gagal mengirim: {state}</p>}
    </form>
  )
}
