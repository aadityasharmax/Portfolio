import { useCallback, useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SnakeGame from './SnakeGame'
import { personal, projects, skills, socials } from '../data/portfolio'

const PROMPT = 'visitor@portfolio:~$'

function runCommand(cmd) {
  const [name, ...args] = cmd.trim().toLowerCase().split(/\s+/)

  switch (name) {
    case 'help':
      return [
        'Available commands:',
        '  about      — who I am',
        '  skills     — what I work with',
        '  projects   — things I have built',
        '  contact    — how to reach me',
        '  socials    — where to find me',
        '  whoami     — identify yourself',
        '  snake      — play a game 🐍',
        '  gravity    — ???',
        '  clear      — clear the terminal',
      ]
    case 'about':
      return [personal.about[0]]
    case 'skills':
      return [skills.map((s) => s.name).join(' · ')]
    case 'projects':
      return projects.map((p) => `→ ${p.title}: ${p.tags.join(', ')}`)
    case 'contact':
      return [`📧 ${personal.email}`, `📍 ${personal.location}`]
    case 'socials':
      return [`GitHub:   ${socials.github}`, `LinkedIn: ${socials.linkedin}`, `Twitter:  ${socials.twitter}`]
    case 'whoami':
      return ['visitor — but you could be my next collaborator 😉']
    case 'sudo':
      return [args.length ? 'Permission denied: nice try though 😏' : 'usage: sudo <command>']
    case 'rm':
      return ['rm: cannot remove anything — this portfolio is indestructible 🛡️']
    case 'coffee':
      return ['☕ Brewing... done! Productivity +100']
    case 'konami':
      return ['Hmm... try pressing ↑ ↑ ↓ ↓ ← → ← → B A somewhere on the page 👀']
    case '':
      return []
    default:
      return [`command not found: ${name}. Type 'help' to see what I can do.`]
  }
}

export default function Terminal() {
  const [history, setHistory] = useState([
    { cmd: null, lines: [`Welcome to ${personal.firstName}'s interactive terminal!`, "Type 'help' to get started."] },
  ])
  const [input, setInput] = useState('')
  const [used, setUsed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [history])

  const onGameExit = useCallback((score) => {
    setPlaying(false)
    setHistory((h) => [
      ...h,
      {
        cmd: 'snake',
        lines: [
          `Game over! Final score: ${score} 🐍`,
          score >= 10 ? 'Impressive. We should work together.' : "Not bad — type 'snake' for a rematch.",
        ],
      },
    ])
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    const cmd = input.trim()
    setInput('')
    if (!used && cmd) {
      setUsed(true)
      window.dispatchEvent(new CustomEvent('achievement', { detail: 'terminal' }))
    }
    if (cmd.toLowerCase() === 'clear') {
      setHistory([])
      return
    }
    if (cmd.toLowerCase() === 'snake') {
      setPlaying(true)
      window.dispatchEvent(new CustomEvent('achievement', { detail: 'gamer' }))
      return
    }
    if (cmd.toLowerCase() === 'gravity') {
      window.dispatchEvent(new Event('trigger-gravity'))
      window.dispatchEvent(new CustomEvent('achievement', { detail: 'physicist' }))
      document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' })
      setHistory((h) => [
        ...h,
        { cmd, lines: ['Gravity toggled in the Skills sector 🪐', 'Go grab a card and throw it!'] },
      ])
      return
    }
    setHistory((h) => [...h, { cmd, lines: runCommand(cmd) }])
  }

  return (
    <section id="terminal" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading kicker="For the curious" title="The Terminal" />

        <Reveal>
          <div
            className="glass overflow-hidden rounded-2xl font-mono text-sm shadow-glow"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-slate-400">{personal.firstName.toLowerCase()}@portfolio — zsh</span>
            </div>

            {/* Game mode swaps the whole body for the snake canvas */}
            {playing ? (
              <SnakeGame onExit={onGameExit} />
            ) : (
            <div ref={bodyRef} className="h-72 overflow-y-auto p-4 leading-relaxed">
              {history.map((entry, i) => (
                <div key={i} className="mb-2">
                  {entry.cmd !== null && (
                    <p>
                      <span className="text-primary">{PROMPT}</span>{' '}
                      <span className="text-white">{entry.cmd}</span>
                    </p>
                  )}
                  {entry.lines.map((line, j) => (
                    <p key={j} className="whitespace-pre-wrap text-slate-300">{line}</p>
                  ))}
                </div>
              ))}

              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <span className="shrink-0 text-primary">{PROMPT}</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-transparent text-white caret-cyan-400 outline-none"
                  spellCheck="false"
                  autoComplete="off"
                  aria-label="Terminal input"
                />
              </form>
            </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
