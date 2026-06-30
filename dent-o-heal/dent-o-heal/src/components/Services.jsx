import { clinic } from '../lib/clinic.js'

export default function Services() {
  return (
    <section id="services" className="bg-ink-700/[0.03] py-20 sm:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <span className="eyebrow">Treatments</span>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            What we treat
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/65">
            From routine cleaning to full restorations — every treatment follows the same standard
            patients describe in their reviews: careful, explained, and finished properly.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {clinic.services.map((s) => (
            <div key={s.name} className="bg-enamel p-7 transition hover:bg-white">
              <h3 className="font-display text-lg text-ink">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
