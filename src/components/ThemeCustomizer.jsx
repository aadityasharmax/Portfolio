import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiDroplet } from 'react-icons/fi'

const PALETTES = [
  { name: 'Neon', primary: '#22d3ee', accent: '#a855f7' },
  { name: 'Emerald', primary: '#34d399', accent: '#06b6d4' },
  { name: 'Sunset', primary: '#fb7185', accent: '#f97316' },
  { name: 'Electric', primary: '#60a5fa', accent: '#8b5cf6' },
  { name: 'Gold', primary: '#fbbf24', accent: '#f43f5e' },
  { name: 'Candy', primary: '#f472b6', accent: '#c084fc' },
]

function applyPalette(palette) {
  document.documentElement.style.setProperty('--color-primary', palette.primary)
  document.documentElement.style.setProperty('--color-accent', palette.accent)
  localStorage.setItem(
    'accent-theme',
    JSON.stringify({ primary: palette.primary, accent: palette.accent }),
  )
  // Canvas-based components (particles, matrix rain) re-read colors on this.
  window.dispatchEvent(new Event('themechange'))
}

// Floating paintbrush that live-recolors the site's accent palette.
export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false)
  const [activeName, setActiveName] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('accent-theme'))
      return PALETTES.find((p) => p.primary === saved?.primary)?.name ?? 'Neon'
    } catch {
      return 'Neon'
    }
  })

  const pick = (palette) => {
    applyPalette(palette)
    setActiveName(palette.name)
  }

  return (
    <div className="fixed bottom-6 left-5 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="glass absolute bottom-16 left-0 w-48 rounded-2xl p-4"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              Pick a vibe
            </p>
            <div className="grid grid-cols-3 gap-3">
              {PALETTES.map((palette) => (
                <button
                  key={palette.name}
                  onClick={() => pick(palette)}
                  title={palette.name}
                  aria-label={`${palette.name} theme`}
                  className={`mx-auto h-9 w-9 rounded-full transition-transform hover:scale-110 ${
                    activeName === palette.name ? 'ring-2 ring-white/70 ring-offset-2 ring-offset-night' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${palette.primary} 50%, ${palette.accent} 50%)`,
                  }}
                />
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-slate-500">{activeName}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Customize theme colors"
        className="glass flex h-12 w-12 items-center justify-center rounded-full text-xl text-primary shadow-glow transition-transform hover:scale-110"
      >
        <FiDroplet />
      </button>
    </div>
  )
}
