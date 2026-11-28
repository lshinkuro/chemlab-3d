import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { installGlobalErrorReporting } from './lib/errors'
import { installLinkInterceptor } from './lib/router'
import { startSync } from './lib/sync'

installLinkInterceptor()
installGlobalErrorReporting()
void startSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
