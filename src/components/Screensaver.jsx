import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { personal } from '../data/portfolio'

const IDLE_MS = 45000

// DVD-style screensaver: after ~45s of inactivity the screen dims and the
// logo bounces around. Any input wakes the page instantly.
export default function Screensaver() {
  const [active, setActive] = useState(false)
  const logoRef = useRef(null)

  useEffect(() => {
    let idleTimer
    const resetIdle = () => {
      clearTimeout(idleTimer)
      setActive(false)
      idleTimer = setTimeout(() => setActive(true), IDLE_MS)
    }
    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart']
    events.forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }))
    resetIdle()
    return () => {
      clearTimeout(idleTimer)
      events.forEach((ev) => window.removeEventListener(ev, resetIdle))
    }
  }, [])

  // Bounce loop runs only while the overlay is up.
  useEffect(() => {
    if (!active) return
    const logo = logoRef.current
    const size = { w: 180, h: 72 }
    let x = Math.random() * (window.innerWidth - size.w)
    let y = Math.random() * (window.innerHeight - size.h)
    let vx = 2.2
    let vy = 1.8
    let raf

    const tick = () => {
      x += vx
      y += vy
      if (x <= 0 || x >= window.innerWidth - size.w) vx *= -1
      if (y <= 0 || y >= window.innerHeight - size.h) vy *= -1
      logo.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [active])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[74] bg-night/95 backdrop-blur-sm"
        >
          <div ref={logoRef} className="w-[180px] text-center will-change-transform">
            <p className="font-display text-4xl font-bold text-gradient">
              {personal.firstName}
              <span className="text-white">.dev</span>
            </p>
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-slate-600">
            screensaver — move to wake
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
