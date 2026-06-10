import { FiExternalLink, FiGithub } from 'react-icons/fi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SpotlightCard from './SpotlightCard'
import TiltCard from './TiltCard'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="My work" title="Featured Projects" />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.12}>
              <TiltCard>
                <SpotlightCard
                  as="article"
                  className="glass group overflow-hidden rounded-3xl transition-colors hover:border-primary/40"
                >
                  {/* Thumbnail — swap the gradient/emoji for a real screenshot when ready */}
                  <div
                    className={`flex h-44 items-center justify-center bg-gradient-to-br ${project.gradient} text-6xl transition-transform duration-500 group-hover:scale-[1.03] sm:h-52`}
                  >
                    <span className="drop-shadow-lg">{project.emoji}</span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <div className="flex shrink-0 gap-3 text-lg text-slate-400">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="transition-colors hover:text-primary"
                        >
                          <FiGithub />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="transition-colors hover:text-primary"
                        >
                          <FiExternalLink />
                        </a>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
