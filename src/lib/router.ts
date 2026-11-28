import { useSyncExternalStore } from 'react'

// Minimal History-API router: real URLs (/materi/atom-unsur) that search engines can index.
const subscribe = (cb: () => void) => {
  window.addEventListener('popstate', cb)
  return () => window.removeEventListener('popstate', cb)
}

export const usePath = () => useSyncExternalStore(subscribe, () => location.pathname)

export function navigate(to: string) {
  if (to === location.pathname + location.search) return
  history.pushState(null, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

// Turn plain <a href="/..."> clicks into client-side navigation (keeps middle-click / new-tab behaviour).
export function installLinkInterceptor() {
  // Old links from the hash-router era: /#/materi/x → /materi/x (auth tokens in the hash are left alone).
  if (location.hash.startsWith('#/')) history.replaceState(null, '', location.hash.slice(1))
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element).closest?.('a')
    if (!a || a.target || a.hasAttribute('download')) return
    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin) return
    e.preventDefault()
    navigate(url.pathname + url.search)
  })
}
