import { useEffect, useRef, useState } from 'react'
import { SITE_URL } from '../lib/meta'
import { useT } from '../lib/i18n'
import { supabaseReady } from '../lib/supabase'

const ISSUES = 'https://github.com/lshinkuro/chemlab-3d/issues/new'

// Floating button (bottom right): send a suggestion, or share the current page on WhatsApp.
export default function FabMenu() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const [writing, setWriting] = useState(false)
  const [text, setText] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])

  const toggle = () => {
    setOpen(!open)
    setWriting(false)
    if (status === 'sent') setStatus('idle')
  }

  async function send() {
    setStatus('sending')
    const db = await supabaseReady
    const res = await db?.from('feedback').insert({ message: text.trim().slice(0, 1000), path: location.pathname, user_agent: navigator.userAgent.slice(0, 300) })
    if (!db || res?.error) return setStatus('failed')
    setText('')
    setStatus('sent')
  }

  const share = `https://wa.me/?text=${encodeURIComponent(`${document.title} ${SITE_URL}${location.pathname}`)}`
  return (
    <div className="fab" ref={ref}>
      {open && (
        <div className="fab-panel" role="dialog" aria-label={t('Saran & bagikan')}>
          {!writing ? (
            <>
              <button className="btn" onClick={() => setWriting(true)}>{t('💬 Kirim saran')}</button>
              <a className="btn btn-share" href={share} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>{t('📲 Bagikan ke WhatsApp')}</a>
            </>
          ) : status === 'sent' ? (
            <p>{t('Terima kasih! Saranmu sudah terkirim.')}</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); void send() }}>
              <label htmlFor="fab-text"><b>{t('Saran, ide, atau kesalahan yang kamu temukan')}</b></label>
              <textarea id="fab-text" rows={4} maxLength={1000} required autoFocus value={text} onChange={(e) => setText(e.target.value)} />
              {status === 'failed' && <p className="hint">{t('Gagal terkirim.')} <a href={ISSUES} target="_blank" rel="noreferrer">{t('Kirim lewat GitHub')}</a></p>}
              <button className="btn-orange" disabled={status === 'sending' || !text.trim()}>{status === 'sending' ? t('Mengirim…') : t('Kirim')}</button>
            </form>
          )}
        </div>
      )}
      <button className="fab-button" aria-expanded={open} aria-label={t('Saran & bagikan')} onClick={toggle}>{open ? '✕' : '💬'}</button>
    </div>
  )
}
