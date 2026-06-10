import { useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#@$%&'

// Decodes from random glyphs into `text` the first time it scrolls into view.
export default function ScrambleText({ text, className = '' }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    let interval
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        let frame = 0
        const totalFrames = text.length * 3 + 8
        interval = setInterval(() => {
          frame++
          const revealed = Math.floor((frame / totalFrames) * text.length)
          const scrambled = text
            .split('')
            .map((char, i) => {
              if (char === ' ') return ' '
              if (i < revealed) return char
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            })
            .join('')
          setDisplay(scrambled)
          if (frame >= totalFrames) {
            setDisplay(text)
            clearInterval(interval)
          }
        }, 30)
      },
      { threshold: 0.5 },
    )
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      clearInterval(interval)
    }
  }, [text])

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  )
}
