import { getRecentBookings } from '@/features/manageBooking/services/manageBookingService'
import { getReschedule } from '@/features/reschedule/services/rescheduleStore'
import { formatFlightNo, normalizeFlightNo } from '../utils/format'

/**
 * MOCK BACKEND – DEMO ONLY.
 * Only flights the user has BOOKED can be tracked: they are looked up in the user's bookings.
 * When your real API is ready, replace findFlight() and getDefaultFlight() with fetch()/axios calls
 * (suggested: GET /v1/flight-status?flight=6E572&date=2026-12-12 and GET /v1/users/me/next-flight).
 * Keep the same return shapes and the page does not change.
 *
 * Reschedule: a booking the user rescheduled shows the NEW flight and date. For now that comes from
 * getReschedule() (reschedule/services/rescheduleStore.js). BACKEND: the booking itself will already hold the new
 * flight and date, so remove the getReschedule() lines in describeBooking() below.
 */

// One booking -> the flight that is flying NOW (after a reschedule: the new one) and the original one.
//   flight   = { code: '6E 572', airline, aircraft, date: '2026-12-12', depTime, arrTime, duration, stops, fromCode, toCode }
//   original = the flight before the reschedule (null when it was never rescheduled)
function describeBooking(booking, user) {
  const original = { ...booking.flight, date: booking.search.depart }
  const change = getReschedule(user, booking.id)
  if (!change) return { booking, flight: original, original: null, change: null }

  const flight = {
    ...original,
    code: formatFlightNo(change.flightNo),
    airline: change.airline ?? original.airline,
    aircraft: change.aircraft ?? original.aircraft,
    depTime: change.depTime,
    arrTime: change.arrTime,
    duration: change.duration ?? original.duration,
    stops: change.stops ?? original.stops,
    date: change.date,
  }
  return { booking, flight, original, change }
}

const toResult = ({ booking, flight, original, change }) => ({
  booking,
  flight,
  original,
  change,
  route: { from: booking.search.from, to: booking.search.to }, // { code, city, airport }
  cabin: booking.search.cabin,
})

const departureOf = ({ flight }) => new Date(`${flight.date}T${flight.depTime}:00`)

// The flight number + date typed on the page.
// -> { kind: 'found', booking, flight, original, change, route, cabin }  the flight is in a booking (with its latest schedule)
//    { kind: 'not-found' }
export async function findFlight(user, flightNo, date) {
  const wanted = normalizeFlightNo(flightNo)
  const items = (await getRecentBookings(user)).map((booking) => describeBooking(booking, user))
  const current = items.find(({ booking, flight }) => flight.date === date && (
    normalizeFlightNo(booking.id) === wanted || normalizeFlightNo(flight.code) === wanted
  ))
  if (current) return { kind: 'found', ...toResult(current) }

  return { kind: 'not-found' }
}

// The flight to show when the page opens without a search: the next flight to leave, or the latest one.
// -> { flightNo: 'IN102', date: '2026-12-12' }, or null when the user has no booking
export async function getDefaultFlight(user) {
  const items = (await getRecentBookings(user)).map((booking) => describeBooking(booking, user))
  if (!items.length) return null

  const now = new Date()
  const next = items.filter((item) => departureOf(item) >= now).sort((a, b) => departureOf(a) - departureOf(b))[0]
  const latest = [...items].sort((a, b) => departureOf(b) - departureOf(a))[0]
  const pick = next ?? latest
  return { flightNo: normalizeFlightNo(pick.flight.code), date: pick.flight.date }
}
