import GitHubStats from './GitHubStats'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { personal } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="Introduction" title="About Me" />

        <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          {/* Avatar with rotating gradient ring */}
          <Reveal className="mx-auto">
            <div className="relative h-56 w-56 sm:h-64 sm:w-64">
              <div className="absolute -inset-1.5 animate-spin rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#a855f7,#22d3ee)] [animation-duration:6s]" />
              <div className="glass relative flex h-full w-full items-center justify-center rounded-full bg-night text-7xl">
                {/* Replace this emoji with <img className="h-full w-full rounded-full object-cover" src="/your-photo.jpg" /> */}
                👨‍💻
              </div>
            </div>
          </Reveal>

          <div>
            {personal.about.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="mb-4 leading-relaxed text-slate-400">{paragraph}</p>
              </Reveal>
            ))}

            <div className="mt-8 grid grid-cols-3 gap-4">
              {personal.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.2 + i * 0.1}>
                  <div className="glass rounded-2xl p-4 text-center transition-colors hover:border-primary/40">
                    <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <GitHubStats />
      </div>
    </section>
  )
}
