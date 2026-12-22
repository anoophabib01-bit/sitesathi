import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteProvider } from './lib/siteStore'
import App from './App.jsx'
import { mountToastHost } from './lib/toast'
import './index.css'

mountToastHost()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider>
      <App />
    </SiteProvider>
  </StrictMode>,
)
