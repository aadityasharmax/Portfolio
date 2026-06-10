import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24">
      <div className="aurora right-[5%] top-[20%] h-72 w-72 bg-primary" />
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading kicker="My journey" title="Experience & Education" />

        <div className="relative border-l border-white/10 pl-8 sm:pl-10">
          {experience.map((item, i) => (
            <Reveal key={`${item.title}-${item.period}`} delay={i * 0.1} className="relative pb-12 last:pb-0">
              {/* Glowing timeline dot */}
              <span className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:-left-[45px]" />

              <div className="glass rounded-2xl p-6 transition-colors hover:border-primary/40">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">
                  {item.period}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-accent">{item.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
