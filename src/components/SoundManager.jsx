import { useEffect, useRef, useState } from 'react'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { playChime, playClick, playKey } from '../utils/sound'

// Subtle UI sounds: clicks on buttons/links, keystrokes in inputs,
// a chime on achievements. Off by default; the toggle persists.
export default function SoundManager() {
  const [on, setOn] = useState(() => localStorage.getItem('sound-on') === '1')
  const onRef = useRef(on)
  onRef.current = on

  useEffect(() => {
    const onClick = (e) => {
      if (onRef.current && e.target.closest('a, button')) playClick()
    }
    const onKeyDown = (e) => {
      if (onRef.current && e.key.length === 1 && e.target.closest('input, textarea')) playKey()
    }
    const onAchievement = () => {
      if (onRef.current) playChime()
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('achievement-unlocked', onAchievement)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('achievement-unlocked', onAchievement)
    }
  }, [])

  const toggle = () => {
    const next = !on
    localStorage.setItem('sound-on', next ? '1' : '0')
    if (next) playChime()
    setOn(next)
  }

  return (
    <button
      onClick={toggle}
      aria-label={on ? 'Mute sounds' : 'Enable sounds'}
      title={on ? 'Sounds: on' : 'Sounds: off'}
      className="glass fixed bottom-[88px] left-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full text-xl text-primary shadow-glow transition-transform hover:scale-110"
    >
      {on ? <FiVolume2 /> : <FiVolumeX />}
    </button>
  )
}
