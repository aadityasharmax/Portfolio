import Reveal from './Reveal'
import ScrambleText from './ScrambleText'

export default function SectionHeading({ kicker, title }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">{kicker}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
        <ScrambleText text={title} />
      </h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
    </Reveal>
  )
}
