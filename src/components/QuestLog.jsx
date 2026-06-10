import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { ACHIEVEMENTS, getUnlocked } from '../data/achievements'

const SHORTCUTS = [
  { keys: 'Ctrl K', desc: 'Command palette' },
  { keys: '?', desc: 'This quest log' },
  { keys: '↑↑↓↓←→←→BA', desc: 'Try it and see 👀' },
]

const COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'snake', 'gravity', 'coffee', 'sudo']

// Game-style overlay listing every shortcut, terminal command, and
// achievement badge. Open with `?` or via the command palette.
export default function QuestLog() {
  const [open, setOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(getUnlocked)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '?' && !e.target.closest('input, textarea')) {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpenEvent = () => setOpen(true)
    const onUnlock = () => setUnlocked(getUnlocked())
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-questlog', onOpenEvent)
    window.addEventListener('achievement-unlocked', onUnlock)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-questlog', onOpenEvent)
      window.removeEventListener('achievement-unlocked', onUnlock)
    }
  }, [])

  // Opening the log is itself an achievement.
  useEffect(() => {
    if (open) window.dispatchEvent(new CustomEvent('achievement', { detail: 'curious' }))
  }, [open])

  const entries = Object.entries(ACHIEVEMENTS)
  const found = entries.filter(([id]) => unlocked.has(id)).length

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[77] flex items-center justify-center bg-night/80 px-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="glass max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Quest Log <span className="text-gradient">🗺️</span>
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Achievements found: <span className="text-primary">{found}</span> / {entries.length}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close quest log"
                className="glass rounded-full p-2 text-slate-300 hover:text-primary"
              >
                <FiX />
              </button>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {entries.map(([id, ach]) => {
                const isUnlocked = unlocked.has(id)
                return (
                  <div
                    key={id}
                    className={`glass rounded-2xl p-4 text-center transition-colors ${
                      isUnlocked ? 'border-primary/40' : 'opacity-60'
                    }`}
                  >
                    <p className={`text-3xl ${isUnlocked ? '' : 'grayscale blur-[3px]'}`}>
                      {ach.emoji}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-white">
                      {isUnlocked ? ach.title : '???'}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-slate-400">
                      {isUnlocked ? ach.text : 'Keep exploring to unlock'}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Shortcuts */}
            <p className="mb-2 mt-7 text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
              Keyboard shortcuts
            </p>
            <div className="space-y-2">
              {SHORTCUTS.map((s) => (
                <div key={s.desc} className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{s.desc}</span>
                  <kbd className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-primary">
                    {s.keys}
                  </kbd>
                </div>
              ))}
            </div>

            {/* Terminal commands */}
            <p className="mb-2 mt-7 text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
              Terminal commands
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMANDS.map((cmd) => (
                <code
                  key={cmd}
                  className="rounded-lg border border-primary/20 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
                >
                  {cmd}
                </code>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
