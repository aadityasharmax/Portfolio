import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiCheck,
  FiCode,
  FiCopy,
  FiGithub,
  FiHome,
  FiLinkedin,
  FiMail,
  FiSearch,
  FiTerminal,
  FiTwitter,
  FiUser,
  FiZap,
} from 'react-icons/fi'
import { navLinks, personal, socials } from '../data/portfolio'

const sectionIcons = {
  '#home': FiHome,
  '#about': FiUser,
  '#skills': FiZap,
  '#projects': FiCode,
  '#experience': FiUser,
  '#contact': FiMail,
}

function buildCommands() {
  const navigate = navLinks.map((link) => ({
    group: 'Navigate',
    label: `Go to ${link.label}`,
    keywords: link.label.toLowerCase(),
    icon: sectionIcons[link.href] ?? FiHome,
    run: () => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }),
  }))

  return [
    ...navigate,
    {
      group: 'Navigate',
      label: 'Go to Terminal',
      keywords: 'terminal cli console',
      icon: FiTerminal,
      run: () => document.querySelector('#terminal')?.scrollIntoView({ behavior: 'smooth' }),
    },
    {
      group: 'Actions',
      label: 'Copy email address',
      keywords: 'email copy contact mail',
      icon: FiCopy,
      copies: true,
      run: () => navigator.clipboard.writeText(personal.email),
    },
    {
      group: 'Actions',
      label: 'Open GitHub',
      keywords: 'github code repos',
      icon: FiGithub,
      run: () => window.open(socials.github, '_blank'),
    },
    {
      group: 'Actions',
      label: 'Open LinkedIn',
      keywords: 'linkedin connect',
      icon: FiLinkedin,
      run: () => window.open(socials.linkedin, '_blank'),
    },
    {
      group: 'Actions',
      label: 'Open Twitter',
      keywords: 'twitter x social',
      icon: FiTwitter,
      run: () => window.open(socials.twitter, '_blank'),
    },
    {
      group: 'Fun',
      label: 'Unleash the matrix',
      keywords: 'matrix rain hack easter egg fun',
      icon: FiZap,
      run: () => window.dispatchEvent(new Event('trigger-matrix')),
    },
    {
      group: 'Fun',
      label: 'Open quest log',
      keywords: 'quest achievements badges secrets shortcuts',
      icon: FiZap,
      run: () => window.dispatchEvent(new Event('open-questlog')),
    },
    {
      group: 'Fun',
      label: 'Toggle gravity mode',
      keywords: 'gravity physics fall throw cards',
      icon: FiZap,
      run: () => {
        window.dispatchEvent(new Event('trigger-gravity'))
        window.dispatchEvent(new CustomEvent('achievement', { detail: 'physicist' }))
        document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' })
      },
    },
  ]
}

// VS Code-style palette: Ctrl/Cmd+K (or the navbar button) to open,
// type to filter, arrows + Enter to run.
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const [copiedLabel, setCopiedLabel] = useState(null)
  const inputRef = useRef(null)
  const commands = useMemo(buildCommands, [])

  const filtered = commands.filter((cmd) => {
    const q = query.toLowerCase().trim()
    return !q || cmd.label.toLowerCase().includes(q) || cmd.keywords.includes(q)
  })

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
        setQuery('')
        setSelected(0)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpenEvent = () => {
      setOpen(true)
      setQuery('')
      setSelected(0)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-palette', onOpenEvent)
    }
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const execute = (cmd) => {
    cmd.run()
    if (cmd.copies) {
      // Flash a check mark so the user knows the copy landed.
      setCopiedLabel(cmd.label)
      setTimeout(() => {
        setCopiedLabel(null)
        setOpen(false)
      }, 800)
    } else {
      setOpen(false)
    }
  }

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => (s + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => (s - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter' && filtered[selected]) {
      execute(filtered[selected])
    }
  }

  let lastGroup = null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[78] flex items-start justify-center bg-night/70 px-4 pt-[18vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="glass w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <FiSearch className="shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelected(0)
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <kbd className="shrink-0 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-slate-500">
                  No commands found for "{query}"
                </p>
              )}
              {filtered.map((cmd, i) => {
                const showGroup = cmd.group !== lastGroup
                lastGroup = cmd.group
                const Icon = copiedLabel === cmd.label ? FiCheck : cmd.icon
                return (
                  <div key={cmd.label}>
                    {showGroup && (
                      <p className="px-3 pb-1 pt-3 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                        {cmd.group}
                      </p>
                    )}
                    <button
                      onClick={() => execute(cmd)}
                      onMouseEnter={() => setSelected(i)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        i === selected ? 'bg-primary/15 text-white' : 'text-slate-300'
                      }`}
                    >
                      <Icon
                        className={copiedLabel === cmd.label ? 'text-emerald-400' : 'text-primary'}
                      />
                      {copiedLabel === cmd.label ? 'Copied!' : cmd.label}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
