import { clinic } from '../lib/clinic.js'
import StatusBadge from './StatusBadge.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-enamel">
      {/* ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(60% 50% at 12% 8%, rgba(216,155,60,0.16) 0%, transparent 60%), radial-gradient(50% 40% at 90% 100%, rgba(232,180,168,0.10) 0%, transparent 60%)'
        }}
      />

      <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <StatusBadge variant="dark" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-turmeric">
              Tagore Garden, New Delhi
            </span>
          </div>

          <h1 className="font-display text-[2.5rem] leading-[1.08] tracking-tight sm:text-[3.4rem]">
            {clinic.tagline}
          </h1>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-enamel/70">
            Led by {clinic.doctor}, DENT-O-HEAL treats every patient — from first-time visitors to
            elderly parents who need a little extra patience — the way the practice has built its
            reputation: carefully explained, gently performed, properly finished.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="rounded-full bg-turmeric px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-turmeric-600"
            >
              Book an appointment
            </a>
            <a
              href={`tel:${clinic.phoneTel}`}
              className="rounded-full border border-enamel/25 px-6 py-3.5 font-mono text-sm text-enamel transition hover:border-enamel/60"
            >
              Call {clinic.phoneDisplay}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-enamel/10 pt-6">
            {clinic.badges.map((b) => (
              <span key={b} className="text-xs text-enamel/55">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Rating / trust panel */}
        <div className="rounded-xl border border-enamel/10 bg-ink-700/60 p-7 shadow-soft backdrop-blur-sm sm:p-9">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-turmeric">Patient rating</span>
            <a
              href={clinic.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-enamel/50 underline-offset-4 hover:text-enamel/80 hover:underline"
            >
              View on Google
            </a>
          </div>

          <div className="mt-4 flex items-end gap-3">
            <span className="font-display text-6xl text-enamel">{clinic.rating.toFixed(1)}</span>
            <div className="mb-2">
              <div className="flex gap-0.5 text-turmeric">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="mt-1 text-xs text-enamel/55">from {clinic.reviewCount} verified reviews</p>
            </div>
          </div>

          <div className="mt-7 space-y-4 border-t border-enamel/10 pt-6">
            {clinic.reviews.slice(0, 1).map((r) => (
              <blockquote key={r.name} className="text-sm leading-relaxed text-enamel/75">
                "{r.text.length > 120 ? r.text.slice(0, 120) + '…' : r.text}"
                <footer className="mt-2 text-xs text-enamel/45">— {r.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
      <path d="M10 1.5l2.6 5.45 6 .78-4.4 4.13 1.18 5.94L10 14.9l-5.38 2.9 1.18-5.94L1.4 7.73l6-.78L10 1.5z" />
    </svg>
  )
}
