import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import TiltCard from './TiltCard'
import { personal } from '../data/portfolio'

// Syntax-colored token stream, typed out character by character.
const C = {
  kw: 'text-purple-400',
  var: 'text-cyan-300',
  prop: 'text-sky-300',
  str: 'text-emerald-300',
  bool: 'text-orange-400',
  punct: 'text-slate-500',
}

function buildLines() {
  const first = personal.firstName.toLowerCase()
  return [
    [
      { t: 'const ', c: C.kw },
      { t: first, c: C.var },
      { t: ' = {', c: C.punct },
    ],
    [
      { t: '  name', c: C.prop },
      { t: ': ', c: C.punct },
      { t: `'${personal.name}'`, c: C.str },
      { t: ',', c: C.punct },
    ],
    [
      { t: '  role', c: C.prop },
      { t: ': ', c: C.punct },
      { t: `'${personal.roles[0]}'`, c: C.str },
      { t: ',', c: C.punct },
    ],
    [
      { t: '  skills', c: C.prop },
      { t: ': [', c: C.punct },
      { t: "'React'", c: C.str },
      { t: ', ', c: C.punct },
      { t: "'Node.js'", c: C.str },
      { t: ', ', c: C.punct },
      { t: "'...'", c: C.str },
      { t: '],', c: C.punct },
    ],
    [
      { t: '  loves', c: C.prop },
      { t: ': ', c: C.punct },
      { t: "'turning ideas into products'", c: C.str },
      { t: ',', c: C.punct },
    ],
    [
      { t: '  hireable', c: C.prop },
      { t: ': ', c: C.punct },
      { t: 'true', c: C.bool },
      { t: ',', c: C.punct },
    ],
    [{ t: '};', c: C.punct }],
  ]
}

export default function CodeWindow({ startDelay = 2800 }) {
  const lines = useMemo(buildLines, [])
  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.reduce((s, seg) => s + seg.t.length, 0), 0),
    [lines],
  )
  const [typed, setTyped] = useState(0)

  // Wait for the preloader to clear, then type the snippet out.
  useEffect(() => {
    let interval
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setTyped((n) => {
          if (n >= total) {
            clearInterval(interval)
            return n
          }
          return n + 1
        })
      }, 32)
    }, startDelay)
    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [total, startDelay])

  // Walk the token stream, emitting only the first `typed` characters.
  let budget = typed
  const renderedLines = lines.map((line) => {
    const segments = []
    for (const seg of line) {
      if (budget <= 0) break
      const text = seg.t.slice(0, budget)
      budget -= seg.t.length
      segments.push({ ...seg, t: text })
    }
    return segments
  })

  // The caret sits on the last line that has any text (or the first).
  const caretLine = Math.max(
    0,
    renderedLines.findLastIndex((segs) => segs.length > 0),
  )

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <TiltCard max={10}>
        <div className="relative">
          {/* Glow halo behind the window */}
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-primary/30 to-accent/30 blur-2xl" />

          <div className="glass relative overflow-hidden rounded-2xl font-mono text-[13px] shadow-2xl sm:text-sm">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-slate-400">developer.js</span>
            </div>

            {/* Code body */}
            <div className="p-5 leading-7">
              {renderedLines.map((segments, i) => (
                <div key={i} className="flex">
                  <span className="w-7 shrink-0 select-none text-right text-slate-600">
                    {i + 1}
                  </span>
                  <span className="pl-4 whitespace-pre">
                    {segments.map((seg, j) => (
                      <span key={j} className={seg.c}>
                        {seg.t}
                      </span>
                    ))}
                    {i === caretLine && typed < total && <span className="caret" />}
                    {i === lines.length - 1 && typed >= total && <span className="caret" />}
                  </span>
                </div>
              ))}
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/5 px-4 py-2 text-[11px] text-slate-500">
              <span>
                <span className={typed >= total ? 'text-emerald-400' : 'text-yellow-400'}>●</span>{' '}
                {typed >= total ? 'ready to collaborate' : 'compiling awesomeness...'}
              </span>
              <span>JavaScript · UTF-8</span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
