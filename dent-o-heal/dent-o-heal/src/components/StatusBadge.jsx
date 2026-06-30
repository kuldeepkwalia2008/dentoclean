import { useEffect, useState } from 'react'
import { getOpenStatus } from '../lib/hours.js'
import { clinic } from '../lib/clinic.js'

export default function StatusBadge({ variant = 'light' }) {
  const [status, setStatus] = useState(() => getOpenStatus(clinic.hours))

  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus(clinic.hours)), 60_000)
    return () => clearInterval(id)
  }, [])

  const dotColor = status.isOpen ? 'bg-turmeric' : 'bg-gum'
  const tone =
    variant === 'light'
      ? 'bg-white/90 text-ink border border-line'
      : 'bg-ink-700/60 text-enamel border border-white/15'

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium ${tone}`}>
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dotColor} opacity-60`} />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      {status.label}
    </span>
  )
}
