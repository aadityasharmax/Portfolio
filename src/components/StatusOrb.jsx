import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'

// Live availability pill driven by the actual time in India.
function getStatus() {
  const ist = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
  const hour = ist.getHours() + ist.getMinutes() / 60
  const time = ist.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  let status
  if (hour < 6) status = { dot: 'bg-slate-500', text: '😴 asleep — leave a message' }
  else if (hour < 9) status = { dot: 'bg-amber-400', text: '🌅 early bird mode' }
  else if (hour < 13) status = { dot: 'bg-green-400', text: '☕ probably coding right now' }
  else if (hour < 14) status = { dot: 'bg-amber-400', text: '🍜 lunch break' }
  else if (hour < 19) status = { dot: 'bg-green-400', text: '💻 deep in work mode' }
  else if (hour < 23) status = { dot: 'bg-green-400', text: '🎧 side-project hours' }
  else status = { dot: 'bg-slate-500', text: '😴 asleep — leave a message' }

  return { ...status, time }
}

export default function StatusOrb() {
  const [status, setStatus] = useState(getStatus)

  useEffect(() => {
    const interval = setInterval(() => setStatus(getStatus()), 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      title={`${personal.firstName}'s local time: ${status.time} IST`}
      className="glass fixed right-5 top-20 z-40 hidden items-center gap-2.5 rounded-full px-4 py-2 text-xs text-slate-300 md:flex"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className={`absolute h-full w-full animate-ping rounded-full ${status.dot} opacity-60`} />
        <span className={`h-2.5 w-2.5 rounded-full ${status.dot}`} />
      </span>
      {status.text}
      <span className="text-slate-500">· {status.time} IST</span>
    </div>
  )
}
