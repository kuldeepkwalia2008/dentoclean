import { clinic } from '../lib/clinic.js'
import { getWeeklySchedule } from '../lib/hours.js'
import StatusBadge from './StatusBadge.jsx'

export default function Location() {
  const schedule = getWeeklySchedule(clinic.hours)
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    clinic.address.embedQuery
  )}&output=embed`

  return (
    <section id="location" className="container-page py-20 sm:py-28">
      <span className="eyebrow">Visit us</span>
      <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        Find DENT-O-HEAL
      </h2>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-ink/40">Address</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
              {clinic.address.line1}
              <br />
              {clinic.address.line2}
            </p>
            <p className="mt-1 font-mono text-xs text-ink/40">{clinic.address.plusCode}</p>
            <a
              href={clinic.address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm font-medium text-turmeric-600 underline-offset-4 hover:underline"
            >
              Get directions →
            </a>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wide text-ink/40">Contact</h3>
            <a href={`tel:${clinic.phoneTel}`} className="mt-2 block font-mono text-lg text-ink hover:text-turmeric-600">
              {clinic.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-sm text-ink/60 hover:text-ink"
            >
              Message on WhatsApp →
            </a>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-wide text-ink/40">Hours</h3>
              <StatusBadge />
            </div>
            <ul className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line">
              {schedule.map((d) => (
                <li
                  key={d.day}
                  className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                    d.day === todayName ? 'bg-turmeric-100/60 font-medium text-ink' : 'text-ink/65'
                  }`}
                >
                  <span>{d.day}</span>
                  <span className="font-mono text-xs">{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-line shadow-soft">
          <iframe
            title="DENT-O-HEAL location map"
            src={mapSrc}
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
