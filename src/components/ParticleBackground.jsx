import { useEffect, useRef } from 'react'

function hexToRgb(hex) {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim())
  if (!match) return null
  return `${parseInt(match[1], 16)}, ${parseInt(match[2], 16)}, ${parseInt(match[3], 16)}`
}

// Particle/line colors come from the theme variables so the theme
// customizer recolors the whole field live.
function readThemeColors() {
  const styles = getComputedStyle(document.documentElement)
  return {
    primary: hexToRgb(styles.getPropertyValue('--color-primary')) ?? '34, 211, 238',
    accent: hexToRgb(styles.getPropertyValue('--color-accent')) ?? '168, 85, 247',
  }
}

// Lightweight canvas particle field: drifting dots connected by lines,
// gently repelled by the mouse. Fixed behind all content.
export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: null, y: null }
    let colors = readThemeColors()
    let particles = []
    let meteors = []
    let nextMeteorAt = performance.now() + 5000 + Math.random() * 8000
    let raf

    const onThemeChange = () => {
      colors = readThemeColors()
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(110, Math.floor((canvas.width * canvas.height) / 16000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
      }))
    }

    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    // Occasional meteor streaking diagonally across the sky.
    const updateMeteors = (now) => {
      if (now > nextMeteorAt) {
        meteors.push({
          x: Math.random() * canvas.width * 0.7,
          y: -30,
          vx: 9 + Math.random() * 6,
          vy: 5 + Math.random() * 4,
          len: 14 + Math.random() * 10,
          life: 1,
        })
        nextMeteorAt = now + 9000 + Math.random() * 11000
      }

      for (const m of meteors) {
        m.x += m.vx
        m.y += m.vy
        m.life -= 0.008
        const tailX = m.x - m.vx * m.len
        const tailY = m.y - m.vy * m.len
        const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
        gradient.addColorStop(0, `rgba(255, 255, 255, ${0.9 * m.life})`)
        gradient.addColorStop(0.3, `rgba(${colors.primary}, ${0.5 * m.life})`)
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(tailX, tailY)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.stroke()
      }
      meteors = meteors.filter(
        (m) => m.life > 0 && m.x < canvas.width + 200 && m.y < canvas.height + 200,
      )
    }

    const tick = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      updateMeteors(now ?? performance.now())

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        if (mouse.x !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120
            p.x += (dx / dist) * force * 2
            p.y += (dy / dist) * force * 2
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${colors.primary}, 0.55)`
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(${colors.accent}, ${0.14 * (1 - dist / 130)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    tick(performance.now())
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('themechange', onThemeChange)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('themechange', onThemeChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}
