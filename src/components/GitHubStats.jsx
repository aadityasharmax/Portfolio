import { useEffect, useState } from 'react'
import { FiBook, FiStar, FiUsers } from 'react-icons/fi'
import Reveal from './Reveal'
import { socials } from '../data/portfolio'

const username = socials.github.split('/').filter(Boolean).pop()

// Live stats pulled from the public GitHub API. Renders nothing until the
// username in data/portfolio.js points at a real account.
export default function GitHubStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (!username || username === 'your-username') return

    const load = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
        ])
        if (!userRes.ok || !reposRes.ok) return
        const user = await userRes.json()
        const repos = await reposRes.json()
        const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
        setStats({ repos: user.public_repos, followers: user.followers, stars })
      } catch {
        // Offline or rate-limited — quietly skip the section.
      }
    }
    load()
  }, [])

  if (!stats) return null

  const items = [
    { icon: FiBook, value: stats.repos, label: 'Public Repos' },
    { icon: FiUsers, value: stats.followers, label: 'Followers' },
    { icon: FiStar, value: stats.stars, label: 'Stars Earned' },
  ]

  return (
    <Reveal delay={0.2} className="mt-10">
      <a
        href={socials.github}
        target="_blank"
        rel="noreferrer"
        className="glass group flex flex-wrap items-center justify-around gap-6 rounded-2xl p-6 transition-colors hover:border-primary/40"
      >
        <p className="w-full text-center text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
          Live from GitHub <span className="ml-1 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400 align-middle" />
        </p>
        {items.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="text-xl text-primary" />
            <div>
              <p className="font-display text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-slate-400">{label}</p>
            </div>
          </div>
        ))}
      </a>
    </Reveal>
  )
}
