import { useState } from 'react'
import { clinic } from '../lib/clinic.js'

const SERVICE_OPTIONS = clinic.services.map((s) => s.name)

const initialForm = {
  name: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  preferredDate: '',
  message: '',
  // honeypot field — real users never fill this in; bots usually do
  company: ''
}

export default function BookingForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || !form.phone.trim()) {
      setStatus('error')
      setErrorMsg('Please add your name and phone number so we can confirm your visit.')
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data?.error || 'Something went wrong. Please call us instead.')
      }

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please call us instead.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-turmeric/30 bg-turmeric-100/50 p-8 text-center">
        <h3 className="font-display text-xl text-ink">Request received</h3>
        <p className="mt-2 text-sm text-ink/65">
          Thank you — we'll call you at the number you provided to confirm a time. For anything
          urgent, call us directly at{' '}
          <a href={`tel:${clinic.phoneTel}`} className="font-mono text-turmeric-600 hover:underline">
            {clinic.phoneDisplay}
          </a>
          .
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm font-medium text-ink/60 underline-offset-4 hover:text-ink hover:underline"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* honeypot — hidden from real users */}
      <input
        type="text"
        name="company"
        value={form.company}
        onChange={(e) => update('company', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your name"
            className="input"
            required
          />
        </Field>
        <Field label="Phone number" required>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="98765 43210"
            className="input"
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Treatment">
          <select value={form.service} onChange={(e) => update('service', e.target.value)} className="input">
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>
        <Field label="Preferred date">
          <input
            type="date"
            value={form.preferredDate}
            onChange={(e) => update('preferredDate', e.target.value)}
            className="input"
          />
        </Field>
      </div>

      <Field label="Anything we should know?">
        <textarea
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Describe your symptoms or what you need, if you can."
          rows={3}
          className="input resize-none"
        />
      </Field>

      {status === 'error' && (
        <p role="alert" className="rounded-md bg-gum-50 px-4 py-3 text-sm text-ink/80">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-enamel transition hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Request appointment'}
      </button>

      <p className="text-center text-xs text-ink/40">
        Prefer to talk? Call{' '}
        <a href={`tel:${clinic.phoneTel}`} className="font-mono text-ink/60 hover:text-ink">
          {clinic.phoneDisplay}
        </a>
      </p>
    </form>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink/45">
        {label} {required && <span className="text-turmeric-600">*</span>}
      </span>
      {children}
    </label>
  )
}
