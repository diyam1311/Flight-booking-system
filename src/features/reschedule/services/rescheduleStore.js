/**
 * MOCK BACKEND – DEMO ONLY.
 * Remembers, in the browser (localStorage), which booking was rescheduled and to which new flight.
 * The Flight Status page reads it, so it shows the NEW flight and date after a reschedule.
 *
 * When your real API is ready: the backend changes the booking itself (new flight + date) when the reschedule is
 * confirmed. Then delete this file, saveReschedule() in rescheduleService.js and getReschedule() in
 * flightStatus/services/flightStatusService.js - the Flight Status page already reads booking.flight and
 * booking.search.depart, so it will show the new flight without any other change.
 *
 * A saved change looks like:
 *   { flightNo: '6E-5188', airline, aircraft, depTime: '09:30', arrTime: '11:40', duration: '2h 10m', stops,
 *     date: '2026-07-04', fromTerminal: '2', toTerminal: '1', rescheduledAt: '2026-07-02T10:15:00.000Z' }
 */
const KEY = 'mobiyantra_reschedules_v1'

const userKey = (user) => KEY + '_' + (user.id ?? user.email)

function readAll(user) {
  try {
    return JSON.parse(localStorage.getItem(userKey(user))) ?? {}
  } catch {
    return {}
  }
}

// "Indira Gandhi Intl, T2" -> "2"  ('' when there is no terminal in the text)
const terminalOf = (airport = '') => airport.match(/T-?(\d)/)?.[1] ?? ''

// The flight + date the user picked in the reschedule flow -> what is saved
export function buildReschedule(flight, date) {
  return {
    flightNo: flight.flightNo,
    airline: flight.airline,
    aircraft: flight.aircraft,
    depTime: flight.depTime,
    arrTime: flight.arrTime,
    duration: flight.duration,
    stops: flight.stops,
    date: date.id, // 'YYYY-MM-DD'
    fromTerminal: terminalOf(flight.from?.airport),
    toTerminal: terminalOf(flight.to?.airport),
    rescheduledAt: new Date().toISOString(),
  }
}

export function saveReschedule(user, bookingId, change) {
  localStorage.setItem(userKey(user), JSON.stringify({ ...readAll(user), [bookingId]: change }))
}

// -> the saved change of this booking, or null when it was never rescheduled
export function getReschedule(user, bookingId) {
  return readAll(user)[bookingId] ?? null
}
