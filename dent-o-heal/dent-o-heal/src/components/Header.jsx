import { clinic } from '../lib/clinic.js'

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Why patients choose us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit us', href: '#location' }
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-enamel/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-ink">DENT-O-HEAL</span>
          <span className="hidden font-body text-sm text-ink/50 sm:inline">डेंट-ओ-हील</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-ink/70 transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${clinic.phoneTel}`}
            className="hidden font-mono text-sm text-ink/80 hover:text-ink sm:inline"
          >
            {clinic.phoneDisplay}
          </a>
          <a
            href="#booking"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-enamel transition hover:bg-ink-700"
          >
            Book a visit
          </a>
        </div>
      </div>
    </header>
  )
}
