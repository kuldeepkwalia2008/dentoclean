import { clinic } from '../lib/clinic.js'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-20 text-enamel sm:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Reviews</span>
            <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              {clinic.rating.toFixed(1)} stars, {clinic.reviewCount} patients
            </h2>
          </div>
          <a
            href={clinic.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-enamel/60 underline-offset-4 hover:text-enamel hover:underline"
          >
            Read all reviews on Google →
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {clinic.reviews.map((r) => (
            <figure key={r.name} className="rounded-lg border border-enamel/10 bg-ink-700/50 p-7">
              <div className="flex gap-0.5 text-turmeric">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                    <path d="M10 1.5l2.6 5.45 6 .78-4.4 4.13 1.18 5.94L10 14.9l-5.38 2.9 1.18-5.94L1.4 7.73l6-.78L10 1.5z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-enamel/80">"{r.text}"</blockquote>
              <figcaption className="mt-5 border-t border-enamel/10 pt-4 text-xs text-enamel/45">
                <span className="font-medium text-enamel/70">{r.name}</span> · {r.meta}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
