// Small text helpers of the Flight Status page.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (n) => String(n).padStart(2, '0')

// "in 102" / "IN-102" -> "IN102"  (how flight numbers are compared and kept in the URL)
export const normalizeFlightNo = (text = '') => text.replace(/[\s-]/g, '').toUpperCase()

// Accept flight numbers and alphanumeric booking references such as 6E4FZB or ID-3486.
export const isFlightLookup = (text) => /^[A-Z0-9]{3,8}$/.test(normalizeFlightNo(text))

// "IN102" -> "IN 102"  (how it is shown)
export const formatFlightNo = (text = '') => normalizeFlightNo(text).replace(/^([A-Z0-9]{2})(\d+)$/, '$1 $2')

// "2026-12-12" -> "12 / Dec / 2026"  (the date box)
export function formatInputDate(iso) {
  const [year, month, day] = iso.split('-')
  return `${day} / ${MONTHS[Number(month) - 1]} / ${year}`
}

// "2026-12-12" -> "12 Dec 2026"
export function shortDate(iso) {
  const [year, month, day] = iso.split('-')
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`
}

// a Date -> "14:25"
export const clock = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`
