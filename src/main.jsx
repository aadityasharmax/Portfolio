import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { personal } from './data/portfolio'
import { printConsoleEgg } from './utils/consoleEgg'

printConsoleEgg(personal)

// Re-apply a saved accent theme before first paint to avoid a color flash.
try {
  const saved = JSON.parse(localStorage.getItem('accent-theme'))
  if (saved?.primary && saved?.accent) {
    document.documentElement.style.setProperty('--color-primary', saved.primary)
    document.documentElement.style.setProperty('--color-accent', saved.accent)
  }
} catch {
  // Corrupt or missing — stick with the default palette.
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
