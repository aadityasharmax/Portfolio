import { motion } from 'framer-motion'
import { personal } from '../data/portfolio'

// Full-screen intro: the name draws itself in, then the overlay slides away.
// Mounted by App and removed once `done` flips (see App.jsx).
export default function Preloader() {
  return (
    <motion.div
      key="preloader"
      exit={{ y: '-100%', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-night"
    >
      <svg viewBox="0 0 600 120" className="w-[80vw] max-w-xl">
        <defs>
          <linearGradient id="preloader-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'var(--color-primary)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-accent)' }} />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="preloader-text font-display"
          fontSize="64"
          fontWeight="700"
        >
          {personal.name}
        </text>
      </svg>
    </motion.div>
  )
}
