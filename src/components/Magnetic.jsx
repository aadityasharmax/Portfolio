import { useRef } from 'react'

// Makes its child subtly follow the cursor while hovered, springing back on leave.
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    ref.current.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
  }

  const onMouseLeave = () => {
    ref.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
