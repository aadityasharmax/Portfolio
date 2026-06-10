import { useRef } from 'react'

// Card with a soft radial glow that follows the mouse (see .spotlight in index.css).
export default function SpotlightCard({ children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    ref.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <Tag ref={ref} onMouseMove={onMouseMove} className={`spotlight ${className}`}>
      {children}
    </Tag>
  )
}
