const POINTS = [
  {
    title: 'Patient, not rushed',
    desc: 'Extra time is built into appointments for patients who need procedures explained slowly — particularly elderly patients and anyone visiting with hearing or communication difficulties.'
  },
  {
    title: 'Open to everyone',
    desc: 'DENT-O-HEAL is listed as an LGBTQ+ friendly practice — every patient is treated with the same respect, regardless of who they are.'
  },
  {
    title: 'Pain managed properly',
    desc: 'From root canals to extractions, patients consistently note the same thing afterward: it didn\u2019t hurt the way they expected.'
  },
  {
    title: 'One doctor, full accountability',
    desc: 'You see the same doctor at your check-up as your procedure — no handoffs, no re-explaining your case.'
  }
]

export default function WhyUs() {
  return (
    <section id="why-us" className="container-page py-20 sm:py-28">
      <div className="max-w-xl">
        <span className="eyebrow">Why patients choose us</span>
        <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
          A clinic built around the patients other clinics rush
        </h2>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {POINTS.map((p) => (
          <div key={p.title} className="border-l-2 border-turmeric pl-6">
            <h3 className="font-display text-lg text-ink">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
