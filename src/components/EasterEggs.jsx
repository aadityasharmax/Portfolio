import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ACHIEVEMENTS, getUnlocked, saveUnlocked } from '../data/achievements'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

// Full-screen matrix rain, shown for a few seconds after the Konami code.
function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = 'アァカサタナハマヤラ01<>{}[]/\\=+*'
    const fontSize = 16
    const columns = Math.floor(canvas.width / fontSize)
    const drops = Array(columns).fill(1)

    const themeColor =
      getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim() ||
      '#22d3ee'

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = themeColor
      ctx.font = `${fontSize}px monospace`
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * fontSize, y * fontSize)
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }, 40)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.canvas
      ref={canvasRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="pointer-events-none fixed inset-0 z-[75]"
    />
  )
}

// Listens for the Konami code, terminal usage, and reaching the page bottom;
// rewards each with a one-time achievement toast.
export default function EasterEggs() {
  const [toasts, setToasts] = useState([])
  const [matrixOn, setMatrixOn] = useState(false)
  const unlockedRef = useRef(getUnlocked())
  const keysRef = useRef([])

  const unlock = (id) => {
    if (!ACHIEVEMENTS[id] || unlockedRef.current.has(id)) return
    unlockedRef.current.add(id)
    saveUnlocked(unlockedRef.current)
    // QuestLog refreshes badges, SoundManager chimes, PixelPet celebrates.
    window.dispatchEvent(new CustomEvent('achievement-unlocked', { detail: id }))
    setToasts((t) => [...t, { id, ...ACHIEVEMENTS[id] }])
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id))
    }, 4500)
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      keysRef.current = [...keysRef.current, e.key].slice(-KONAMI.length)
      if (KONAMI.every((k, i) => keysRef.current[i]?.toLowerCase() === k.toLowerCase())) {
        keysRef.current = []
        setMatrixOn(true)
        unlock('konami')
        setTimeout(() => setMatrixOn(false), 5000)
      }
    }

    // The command palette's "Unleash the matrix" action lands here.
    const onTriggerMatrix = () => {
      setMatrixOn(true)
      setTimeout(() => setMatrixOn(false), 5000)
    }

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 10) {
        unlock('explorer')
      }
    }

    const onAchievement = (e) => unlock(e.detail)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll)
    window.addEventListener('achievement', onAchievement)
    window.addEventListener('trigger-matrix', onTriggerMatrix)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('achievement', onAchievement)
      window.removeEventListener('trigger-matrix', onTriggerMatrix)
    }
  }, [])

  return (
    <>
      <AnimatePresence>{matrixOn && <MatrixRain />}</AnimatePresence>

      {/* Sits above the chat bubble so toasts never cover it */}
      <div className="pointer-events-none fixed bottom-24 right-5 z-[76] flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              className="glass flex items-center gap-3 rounded-2xl border-primary/30 px-5 py-4 shadow-glow"
            >
              <span className="text-2xl">{toast.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-white">Achievement: {toast.title}</p>
                <p className="text-xs text-slate-400">{toast.text}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
