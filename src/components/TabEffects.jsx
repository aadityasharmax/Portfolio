import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Title/favicon swap when the tab loses focus, and a welcome-back
// toast for returning visitors.
export default function TabEffects() {
  const [welcomeBack, setWelcomeBack] = useState(false)

  useEffect(() => {
    const originalTitle = document.title
    const favicon = document.querySelector("link[rel='icon']")
    const originalFavicon = favicon?.href

    const onVisibilityChange = () => {
      if (document.hidden) {
        document.title = '👋 Come back!'
        if (favicon) favicon.href = '/favicon-away.svg'
      } else {
        document.title = originalTitle
        if (favicon && originalFavicon) favicon.href = originalFavicon
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    // Greet returning visitors once the preloader has cleared.
    let hideTimer
    const showTimer = setTimeout(() => {
      if (localStorage.getItem('visited')) {
        setWelcomeBack(true)
        hideTimer = setTimeout(() => setWelcomeBack(false), 4500)
      }
      localStorage.setItem('visited', '1')
    }, 3200)

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {welcomeBack && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="glass fixed left-1/2 top-20 z-[76] -translate-x-1/2 rounded-full border-primary/30 px-5 py-2.5 text-sm text-slate-200 shadow-glow"
        >
          👋 Welcome back — good to see you again!
        </motion.div>
      )}
    </AnimatePresence>
  )
}
