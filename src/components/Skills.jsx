import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
} from 'react-icons/si'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SpotlightCard from './SpotlightCard'
import useGravityField from '../hooks/useGravityField'
import { skills } from '../data/portfolio'

// Add an import above and an entry here when you add a skill in data/portfolio.js
const iconMap = {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
}

export default function Skills() {
  const gridRef = useRef(null)
  const [gravity, setGravity] = useState(false)

  // `gravity` in the terminal or command palette toggles physics mode.
  useEffect(() => {
    const toggle = () => setGravity((g) => !g)
    window.addEventListener('trigger-gravity', toggle)
    return () => window.removeEventListener('trigger-gravity', toggle)
  }, [])

  useGravityField(gridRef, gravity)

  return (
    <section id="skills" className="relative scroll-mt-20 py-24">
      <div className="aurora left-[5%] top-[30%] h-72 w-72 bg-accent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="What I work with" title="Skills & Technologies" />

        {gravity && (
          <button
            onClick={() => window.dispatchEvent(new Event('trigger-gravity'))}
            className="glass mx-auto mb-6 block rounded-full px-5 py-2 text-xs font-medium text-primary transition-colors hover:border-primary/50"
          >
            🪐 Gravity disengaged — drag and throw the cards! Click here to restore
          </button>
        )}

        <div ref={gridRef} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon]
            return (
              <Reveal key={skill.name} delay={(i % 4) * 0.08}>
                <SpotlightCard className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-glow">
                  {Icon && (
                    <Icon
                      className="text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
                      style={{ color: skill.color }}
                    />
                  )}
                  <span className="font-medium text-slate-200">{skill.name}</span>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
