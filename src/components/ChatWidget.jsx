import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMessageCircle, FiX } from 'react-icons/fi'
import { personal, skills } from '../data/portfolio'

const QA = [
  {
    q: 'What do you build?',
    a: `I build full-stack web apps — fast frontends, solid APIs, and everything in between. ${personal.tagline}`,
  },
  {
    q: "What's your tech stack?",
    a: `My daily drivers: ${skills.slice(0, 6).map((s) => s.name).join(', ')} and more. Scroll to the Skills section for the full arsenal ⚡`,
  },
  {
    q: 'Are you available for work?',
    a: "Yes! I'm open to new opportunities and collaborations. Drop me a message through the contact form or email me directly 📬",
  },
  {
    q: 'Tell me something fun',
    a: 'There are easter eggs hidden on this site 👀 Try the Konami code (↑↑↓↓←→←→BA), play `snake` in the terminal, or press Ctrl+K...',
  },
  {
    q: 'How do I contact you?',
    a: `Easiest way: ${personal.email}. Or use the contact form at the bottom — it lands straight in my inbox.`,
  },
]

function TypingDots() {
  return (
    <div className="flex gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
          className="h-2 w-2 rounded-full bg-primary"
        />
      ))}
    </div>
  )
}

// Floating "ask me anything" bubble with a scripted bot-Aaditya.
export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Hey, I'm ${personal.firstName}-bot 🤖 Ask me anything!` },
  ])
  const [typing, setTyping] = useState(false)
  const [asked, setAsked] = useState([])
  const bodyRef = useRef(null)

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  const ask = (item) => {
    if (typing) return
    setAsked((a) => [...a, item.q])
    setMessages((m) => [...m, { from: 'user', text: item.q }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: 'bot', text: item.a }])
    }, 1100)
  }

  const remaining = QA.filter((item) => !asked.includes(item.q))

  return (
    <div className="fixed bottom-6 right-5 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="glass absolute bottom-16 right-0 flex h-[440px] w-[330px] flex-col overflow-hidden rounded-2xl sm:w-[360px]"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-4 py-3">
              <div className="relative">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-base">
                  🤖
                </span>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-night bg-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{personal.firstName}-bot</p>
                <p className="text-[11px] text-green-400">online · replies instantly</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.from === 'bot'
                      ? 'rounded-bl-md bg-white/8 text-slate-200'
                      : 'ml-auto rounded-br-md bg-gradient-to-r from-primary/80 to-accent/80 text-night'
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              {typing && (
                <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/8">
                  <TypingDots />
                </div>
              )}
            </div>

            {/* Suggested questions */}
            <div className="border-t border-white/10 p-3">
              {remaining.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {remaining.map((item) => (
                    <button
                      key={item.q}
                      onClick={() => ask(item)}
                      className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary/20"
                    >
                      {item.q}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-1 py-1 text-center text-xs text-slate-400">
                  You've asked everything — let's talk for real 👇{' '}
                  <a href="#contact" onClick={() => setOpen(false)} className="text-primary underline">
                    Contact me
                  </a>
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open chat"
        className="glass relative flex h-12 w-12 items-center justify-center rounded-full text-xl text-primary shadow-glow transition-transform hover:scale-110"
      >
        {open ? <FiX /> : <FiMessageCircle />}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 animate-pulse rounded-full bg-accent" />
        )}
      </button>
    </div>
  )
}
