import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { features } from './config/rollout.js'
import './index.css'
import App from './App.jsx'

if (features.app && !document.querySelector('link[rel="manifest"]')) {
  const manifestLink = document.createElement('link')
  manifestLink.rel = 'manifest'
  manifestLink.href = '/site.webmanifest'
  document.head.append(manifestLink)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
