import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi'
import useTypingEffect from '../hooks/useTypingEffect'
import CodeWindow from './CodeWindow'
import Magnetic from './Magnetic'
import { personal, socials } from '../data/portfolio'

const socialItems = [
  { icon: FiGithub, href: socials.github, label: 'GitHub' },
  { icon: FiLinkedin, href: socials.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: socials.twitter, label: 'Twitter' },
  { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 5) return 'Up late? 🌙'
  if (hour < 12) return 'Good morning ☀️'
  if (hour < 17) return 'Good afternoon 🌤️'
  return 'Good evening 🌙'
}

export default function Hero() {
  const typed = useTypingEffect(personal.roles)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="aurora left-[10%] top-[20%] h-72 w-72 bg-primary" />
      <div className="aurora right-[10%] bottom-[15%] h-80 w-80 bg-accent [animation-delay:-9s]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-28 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 font-display text-primary"
          >
            {getGreeting()} — I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl"
          >
            {personal.name.split(' ')[0]}{' '}
            <span className="text-gradient">{personal.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-display text-xl font-medium text-slate-300 sm:text-3xl"
          >
            {typed}
            <span className="caret" />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="glow-primary inline-block rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 font-medium text-night transition-transform hover:scale-105"
              >
                View My Work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="glass inline-block rounded-full px-7 py-3 font-medium text-white transition-all hover:border-primary/50 hover:text-primary"
              >
                Get In Touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 flex gap-4"
          >
            {socialItems.map(({ icon: Icon, href, label }) => (
              <Magnetic key={label} strength={0.4}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-lg text-slate-300 transition-colors hover:text-primary hover:glow-primary"
                >
                  <Icon />
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </div>

        {/* Self-typing code window — hidden on phones to keep the hero focused */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden md:block"
        >
          <CodeWindow />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-2xl text-slate-500 hover:text-primary"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  )
}
