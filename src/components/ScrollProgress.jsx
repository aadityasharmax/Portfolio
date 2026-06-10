import { motion, useScroll, useSpring } from 'framer-motion'

// Thin gradient bar across the very top showing page scroll progress.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-primary via-indigo-400 to-accent"
      aria-hidden="true"
    />
  )
}
