import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Global styles, ordered: tokens → base → primitives.
import './styles/tokens.css'
import './styles/base.css'
import './components/primitives/motif.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Fire-and-forget analytics (production only).
import('./lib/firebase').then((m) => m.initFirebase()).catch(() => {})
