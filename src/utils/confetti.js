// One-shot confetti burst using the current theme colors.
// Creates its own canvas and removes it when the last particle dies.
export function fireConfetti() {
  const styles = getComputedStyle(document.documentElement)
  const colors = [
    styles.getPropertyValue('--color-primary').trim() || '#22d3ee',
    styles.getPropertyValue('--color-accent').trim() || '#a855f7',
    '#ffffff',
    '#fbbf24',
  ]

  const canvas = document.createElement('canvas')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  canvas.style.cssText = 'position:fixed;inset:0;z-index:85;pointer-events:none'
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')

  const cx = canvas.width / 2
  const cy = canvas.height * 0.6
  const particles = Array.from({ length: 140 }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9
    const speed = 7 + Math.random() * 9
    return {
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      life: 1,
    }
  })

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    let alive = false
    for (const p of particles) {
      p.vy += 0.25
      p.vx *= 0.99
      p.x += p.vx
      p.y += p.vy
      p.rotation += p.spin
      p.life -= 0.012
      if (p.life <= 0) continue
      alive = true
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.globalAlpha = Math.max(p.life, 0)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
      ctx.restore()
    }
    if (alive) {
      requestAnimationFrame(tick)
    } else {
      canvas.remove()
    }
  }
  requestAnimationFrame(tick)
}
