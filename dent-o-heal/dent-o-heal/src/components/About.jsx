import { clinic } from '../lib/clinic.js'

export default function About() {
  return (
    <section className="container-page py-20 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="eyebrow">The practice</span>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            Run by one doctor,
            <br />
            known by name.
          </h2>
        </div>

        <div className="space-y-5 text-[15px] leading-relaxed text-ink/70">
          <p>
            {clinic.doctor} treats patients directly — not a rotating roster of associates — which is
            why families in Tagore Garden keep returning, and why parents bring their own parents
            here. That consistency shows up in the reviews: people don't just thank "the clinic,"
            they thank {clinic.doctor.split(' ')[1]} by name.
          </p>
          <p>
            The clinic's reputation was built on the cases that are hardest to get right — patients
            who are anxious, in pain, hard of hearing, or visiting a dentist for the first time in
            years. The approach is the same every time: explain the procedure before it starts, work
            carefully, and check in along the way.
          </p>
          <div className="mt-2 rounded-lg border border-line bg-white/60 p-5">
            <p className="text-sm italic text-ink/70">
              "Dr. Sidhu was very professional and patient. He made sure my dadi felt safe and
              understood the procedure beforehand... she didn't feel any pain at all."
            </p>
            <p className="mt-2 text-xs text-ink/40">— Bhawani Bhandari, Local Guide</p>
          </div>
        </div>
      </div>
    </section>
  )
}
