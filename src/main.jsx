import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteProvider } from './lib/siteStore'
import App from './App.jsx'
import { mountToastHost } from './lib/toast'
import './index.css'

mountToastHost()

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider>
      <App />
    </SiteProvider>
  </StrictMode>,
)
