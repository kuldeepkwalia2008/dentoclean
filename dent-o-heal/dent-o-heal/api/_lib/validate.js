export function isValidIndianPhone(phone) {
  const digits = String(phone || '').replace(/[^\d]/g, '')
  // Accepts 10-digit local numbers or numbers prefixed with country code 91.
  return /^(91)?[6-9]\d{9}$/.test(digits)
}

export function sanitize(str, maxLen = 1000) {
  return String(str || '').trim().slice(0, maxLen)
}

export function validateAppointmentPayload(body) {
  const errors = []

  const name = sanitize(body.name, 120)
  const phone = sanitize(body.phone, 20)
  const service = sanitize(body.service, 120)
  const preferredDate = sanitize(body.preferredDate, 20)
  const message = sanitize(body.message, 1000)

  if (!name) errors.push('Name is required.')
  if (!phone) {
    errors.push('Phone number is required.')
  } else if (!isValidIndianPhone(phone)) {
    errors.push('Please enter a valid 10-digit phone number.')
  }

  return {
    valid: errors.length === 0,
    errors,
    data: { name, phone, service, preferredDate, message }
  }
}
