import { Component, type ErrorInfo, type ReactNode } from 'react'
import { supabaseReady } from './supabase'

// Errors go to Supabase `client_errors` (insert-only) so we notice crashes without an external service.
let sent = 0
export function reportError(error: unknown, extra = '') {
  if (sent >= 5) return // per page load, so a crash loop cannot flood the table
  sent++
  const e = error instanceof Error ? error : new Error(String(error))
  void supabaseReady.then((db) => db
    ?.from('client_errors')
    .insert({ message: e.message.slice(0, 500), stack: `${e.stack ?? ''}\n${extra}`.slice(0, 2000), path: location.pathname, user_agent: navigator.userAgent.slice(0, 300) })
    .then(({ error: err }) => err && console.warn('Error tidak tercatat:', err.message)))
}

export function installGlobalErrorReporting() {
  window.addEventListener('error', (e) => reportError(e.error ?? e.message))
  window.addEventListener('unhandledrejection', (e) => reportError(e.reason))
}

// Drop the service worker and caches so the next load is guaranteed to be the deployed version.
async function hardReload() {
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations()) ?? []
    await Promise.all(regs.map((r) => r.unregister()))
    await Promise.all(((await window.caches?.keys()) ?? []).map((k) => caches.delete(k)))
  } finally {
    location.reload()
  }
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, info.componentStack ?? '')
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="page" role="alert">
        <h1>Waduh, ada yang error 🧪💥</h1>
        <p>Halaman ini gagal dimuat. Kesalahannya sudah tercatat. Coba muat ulang halaman, atau kembali ke beranda.</p>
        <p>
          <a className="btn btn-orange" href="/">Kembali ke beranda</a> <button onClick={() => void hardReload()}>Muat ulang versi terbaru</button>
        </p>
      </div>
    )
  }
}
