const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
const DAY_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'pm' : 'am'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

/**
 * Computes a live "open now / opens at / closes at" status from a clinic.hours
 * config (see src/lib/clinic.js) and a reference Date (defaults to now).
 */
export function getOpenStatus(hours, now = new Date()) {
  const dayIndex = now.getDay()
  const minutesNow = now.getHours() * 60 + now.getMinutes()
  const todayKey = DAY_KEYS[dayIndex]
  const todayRanges = hours[todayKey] || []

  for (const [start, end] of todayRanges) {
    if (minutesNow >= toMinutes(start) && minutesNow < toMinutes(end)) {
      return {
        isOpen: true,
        label: `Open now · Closes ${formatTime(end)}`,
        shortLabel: 'Open now'
      }
    }
  }

  // Find the next opening time, scanning forward up to 7 days.
  for (let offset = 0; offset < 7; offset++) {
    const checkIndex = (dayIndex + offset) % 7
    const checkKey = DAY_KEYS[checkIndex]
    const ranges = hours[checkKey] || []
    for (const [start] of ranges) {
      if (offset === 0 && toMinutes(start) <= minutesNow) continue
      const dayLabel = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : DAY_LABELS[checkIndex]
      return {
        isOpen: false,
        label: `Closed · Opens ${formatTime(start)}${offset === 0 ? '' : ` ${dayLabel}`}`,
        shortLabel: 'Closed'
      }
    }
  }

  return { isOpen: false, label: 'Closed · Call to confirm hours', shortLabel: 'Closed' }
}

export function getWeeklySchedule(hours) {
  return DAY_KEYS.map((key, i) => ({
    day: DAY_LABELS[i],
    ranges: hours[key] || [],
    text: (hours[key] || []).length
      ? hours[key].map(([s, e]) => `${formatTime(s)} – ${formatTime(e)}`).join(', ')
      : 'Closed'
  }))
}
