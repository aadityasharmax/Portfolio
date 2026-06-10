import { useEffect, useRef, useState } from 'react'

const COLS = 20
const ROWS = 13
const CELL = 16

// Classic snake on a neon grid, played inside the terminal.
// Arrow keys steer; Esc or Q quits; crashing ends the run.
export default function SnakeGame({ onExit }) {
  const canvasRef = useRef(null)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const styles = getComputedStyle(document.documentElement)
    const primary = styles.getPropertyValue('--color-primary').trim() || '#22d3ee'
    const accent = styles.getPropertyValue('--color-accent').trim() || '#a855f7'

    let snake = [
      { x: 8, y: 6 },
      { x: 7, y: 6 },
      { x: 6, y: 6 },
    ]
    let dir = { x: 1, y: 0 }
    let nextDir = dir
    let food = { x: 14, y: 6 }
    let points = 0
    let speed = 130
    let timer
    let alive = true

    const placeFood = () => {
      do {
        food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) }
      } while (snake.some((s) => s.x === food.x && s.y === food.y))
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.95)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Subtle grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)'
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath()
        ctx.moveTo(x * CELL, 0)
        ctx.lineTo(x * CELL, ROWS * CELL)
        ctx.stroke()
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath()
        ctx.moveTo(0, y * CELL)
        ctx.lineTo(COLS * CELL, y * CELL)
        ctx.stroke()
      }

      // Food
      ctx.fillStyle = accent
      ctx.shadowColor = accent
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2)
      ctx.fill()

      // Snake
      ctx.fillStyle = primary
      ctx.shadowColor = primary
      snake.forEach((seg, i) => {
        ctx.shadowBlur = i === 0 ? 12 : 4
        ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2)
      })
      ctx.shadowBlur = 0
    }

    const tick = () => {
      dir = nextDir
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y }

      const hitWall = head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS
      const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y)
      if (hitWall || hitSelf) {
        alive = false
        clearInterval(timer)
        onExit(points)
        return
      }

      snake.unshift(head)
      if (head.x === food.x && head.y === food.y) {
        points++
        setScore(points)
        placeFood()
        // Speed up a touch with every snack.
        if (speed > 70) {
          speed -= 4
          clearInterval(timer)
          timer = setInterval(tick, speed)
        }
      } else {
        snake.pop()
      }
      draw()
    }

    const onKeyDown = (e) => {
      const turns = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      }
      if (turns[e.key]) {
        e.preventDefault()
        const turn = turns[e.key]
        // No reversing into yourself.
        if (turn.x !== -dir.x || turn.y !== -dir.y) nextDir = turn
      }
      if (e.key === 'Escape' || e.key.toLowerCase() === 'q') {
        clearInterval(timer)
        if (alive) onExit(points)
        alive = false
      }
    }

    draw()
    timer = setInterval(tick, speed)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearInterval(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onExit])

  return (
    <div className="flex h-72 flex-col items-center justify-center gap-2 p-4">
      <div className="flex w-full max-w-[320px] items-center justify-between text-xs text-slate-400">
        <span>
          🐍 score: <span className="text-primary">{score}</span>
        </span>
        <span>arrows to steer · Q to quit</span>
      </div>
      <canvas
        ref={canvasRef}
        width={COLS * CELL}
        height={ROWS * CELL}
        className="rounded-lg border border-white/10"
      />
    </div>
  )
}
