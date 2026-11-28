import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary, installGlobalErrorReporting } from './lib/errors'
import { installLinkInterceptor } from './lib/router'
import { startSync } from './lib/sync'

// A lazy page chunk from an older deploy is gone: reload once to get the current app.
window.addEventListener('vite:preloadError', () => {
  if (sessionStorage.getItem('chemlab-chunk-reload')) return
  sessionStorage.setItem('chemlab-chunk-reload', '1')
  location.reload()
})

installLinkInterceptor()
installGlobalErrorReporting()
void startSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Root boundary: an error anywhere (header included) shows a recovery message, never a blank page. */}
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
