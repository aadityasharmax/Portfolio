import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend, FiTwitter } from 'react-icons/fi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { fireConfetti } from '../utils/confetti'
import { personal, socials } from '../data/portfolio'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  // Opens the visitor's mail app with the message pre-filled.
  // Swap for a service like Formspree/EmailJS for true in-page sending.
  const handleSubmit = (e) => {
    e.preventDefault()
    fireConfetti()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    // Let the confetti land before the mail client steals focus.
    setTimeout(() => {
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    }, 700)
  }

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const inputClass =
    'glass w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary/60'

  return (
    <section id="contact" className="relative scroll-mt-20 py-24">
      <div className="aurora left-[20%] bottom-[10%] h-72 w-72 bg-accent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="Get in touch" title="Contact Me" />

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold text-white">
              Let's build something <span className="text-gradient">amazing</span> together
            </h3>
            <p className="mt-4 leading-relaxed text-slate-400">
              I'm currently open to new opportunities and collaborations. Whether you have a
              question, a project idea, or just want to say hi — my inbox is always open.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="group flex items-center gap-4 text-slate-300 transition-colors hover:text-primary"
              >
                <span className="glass flex h-11 w-11 items-center justify-center rounded-full text-primary">
                  <FiMail />
                </span>
                {personal.email}
              </a>
              <div className="flex items-center gap-4 text-slate-300">
                <span className="glass flex h-11 w-11 items-center justify-center rounded-full text-primary">
                  <FiMapPin />
                </span>
                {personal.location}
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              {[
                { icon: FiGithub, href: socials.github, label: 'GitHub' },
                { icon: FiLinkedin, href: socials.linkedin, label: 'LinkedIn' },
                { icon: FiTwitter, href: socials.twitter, label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-lg text-slate-300 transition-all hover:-translate-y-1 hover:text-primary"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                  className={inputClass}
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="Your email"
                  className={inputClass}
                />
              </div>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Your message..."
                rows={5}
                className={`${inputClass} resize-none`}
              />
              <button
                type="submit"
                className="glow-primary flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 font-medium text-night transition-transform hover:scale-[1.02]"
              >
                Send Message <FiSend />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
