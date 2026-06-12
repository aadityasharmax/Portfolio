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
import { skills } from '../data/portfolio'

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

// Infinite horizontal ribbon of tech logos. The list is rendered twice and
// translated -50% so the loop is seamless; pauses on hover.
export default function TechMarquee() {
  const items = [...skills, ...skills]

  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-6 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="marquee-track flex w-max items-center gap-14 pr-14">
        {items.map((skill, i) => {
          const Icon = iconMap[skill.icon]
          return (
            <div key={`${skill.name}-${i}`} className="flex items-center gap-3 opacity-60 transition-opacity hover:opacity-100">
              {Icon && <Icon className="text-2xl" style={{ color: skill.color }} />}
              <span className="whitespace-nowrap text-sm font-medium text-slate-400">{skill.name}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
