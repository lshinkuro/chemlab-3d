import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { signIn, signOut, useAuth } from '../lib/sync'

export default function AccountBox() {
  const { session, syncing } = useAuth()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | string>('idle')

  if (!supabase) return <p className="hint">Mode offline: progres hanya tersimpan di perangkat ini.</p>
  if (session)
    return (
      <div className="account">
        <span>✅ Masuk sebagai <b>{session.user.email}</b>{syncing ? ' · menyinkronkan…' : ' · progres tersinkron'}</span>
        <button onClick={() => void signOut()}>Keluar</button>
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
      <div className="account-row">
        <input id="email" className="search" type="email" required placeholder="email@sekolah.id" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn-orange" disabled={state === 'sending'}>{state === 'sending' ? 'Mengirim…' : 'Kirim link masuk'}</button>
      </div>
      {state === 'sent' && <p className="observe">📬 Cek emailmu, lalu klik link masuk. Progres yang sudah ada di perangkat ini ikut tersimpan.</p>}
      {state !== 'idle' && state !== 'sending' && state !== 'sent' && <p className="why wrong">Gagal mengirim: {state}</p>}
    </form>
  )
}
