import { personal, navLinks } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-bold text-white">
          {personal.firstName}
          <span className="text-gradient">.dev</span>
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {personal.name}. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
