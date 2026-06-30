import BookingForm from './BookingForm.jsx'

export default function Booking() {
  return (
    <section id="booking" className="bg-ink-700/[0.03] py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <span className="eyebrow">Book a visit</span>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            Request an appointment
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink/65">
            Send your details and we'll call to confirm a time — usually within the same business
            day. For urgent pain, please call the clinic directly.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-white p-7 shadow-soft sm:p-9">
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
