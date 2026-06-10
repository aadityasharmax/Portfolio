import { useRef } from 'react'

// 3D tilt-on-hover wrapper. Tilts toward the cursor, resets on leave.
export default function TiltCard({ children, className = '', max = 8 }) {
  const ref = useRef(null)

  const onMouseMove = (e) => {
    const el = ref.current
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) scale(1.02)`
  }

  const onMouseLeave = () => {
    ref.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
