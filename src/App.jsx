import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ParticleBackground from './components/ParticleBackground'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'
import EasterEggs from './components/EasterEggs'
import CommandPalette from './components/CommandPalette'
import ChatWidget from './components/ChatWidget'
import ThemeCustomizer from './components/ThemeCustomizer'
import QuestLog from './components/QuestLog'
import StatusOrb from './components/StatusOrb'
import Screensaver from './components/Screensaver'
import SoundManager from './components/SoundManager'
import TabEffects from './components/TabEffects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechMarquee from './components/TechMarquee'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Terminal from './components/Terminal'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  // Hold the preloader long enough for the name-draw animation to finish.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>
      <CustomCursor />
      <ScrollProgress />
      <EasterEggs />
      <CommandPalette />
      <ChatWidget />
      <ThemeCustomizer />
      <QuestLog />
      <StatusOrb />
      <Screensaver />
      <SoundManager />
      <TabEffects />
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <TechMarquee />
        <Skills />
        <Projects />
        <Experience />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
