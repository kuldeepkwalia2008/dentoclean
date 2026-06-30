import { clinic } from '../lib/clinic.js'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-12 text-enamel/60">
      <div className="container-page flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <span className="font-display text-lg text-enamel">DENT-O-HEAL</span>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">
            {clinic.address.line1}, {clinic.address.line2}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <a href={`tel:${clinic.phoneTel}`} className="font-mono hover:text-enamel">
            {clinic.phoneDisplay}
          </a>
          <a href={clinic.address.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-enamel">
            Open in Google Maps
          </a>
          <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-enamel">
            WhatsApp
          </a>
        </div>
      </div>

      <div className="container-page mt-10 border-t border-enamel/10 pt-6 text-xs text-enamel/35">
        © {new Date().getFullYear()} DENT-O-HEAL · {clinic.doctor}. All rights reserved.
      </div>
    </footer>
  )
}
