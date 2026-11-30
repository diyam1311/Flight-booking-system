import { clock, shortDate } from './format'

/**
 * Works out the LIVE status of a flight from its schedule and the time right now.
 * DEMO: there is no airline data here, so the delay, gate, terminal and belt are made up from the flight number and date
 * (always the same answer for the same flight, so the page does not jump around).
 * BACKEND: when the flight status API is ready, take delay, gate, terminal and belt from it instead of
 * delayFor() and airportInfo() below. The page itself does not change.
 */

const MINUTE = 60 * 1000
const BOARDING_BEFORE = 40 // minutes before departure: "Boarding Time" of the Terminal & Gate card
const DELAYS = [-5, 0, 0, 0, 0, 0, 0, 10, 15, 25, 35, 45] // minutes; most flights are on time

const at = (isoDate, hhmm) => new Date(`${isoDate}T${hhmm}:00`)
const plus = (date, minutes) => new Date(date.getTime() + minutes * MINUTE)

// The same text always gives the same number.
function hash(text) {
  let value = 0
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0
  return value
}

// Delay in minutes. A flight that is more than a day away has no delay yet.
function delayFor(flight, departure, now) {
  if (departure - now > 24 * 60 * MINUTE) return 0
  return DELAYS[hash(`${flight.code}|${flight.date}`) % DELAYS.length]
}

// flight = { code, date: '2026-12-12', depTime: '14:25', arrTime: '16:35', ... }
// -> { state: 'scheduled' | 'boarding' | 'inair' | 'landed', delay, isDelayed, dep, arr, actualDep, estArr, boardingAt, progress (0 to 1) }
export function computeStatus(flight, now = new Date()) {
  const dep = at(flight.date, flight.depTime)
  let arr = at(flight.date, flight.arrTime)
  if (arr <= dep) arr = plus(arr, 24 * 60) // lands after midnight

  const delay = delayFor(flight, dep, now)
  const actualDep = plus(dep, delay)
  const estArr = plus(arr, delay)
  const boardingAt = plus(dep, -BOARDING_BEFORE)

  let state = 'scheduled'
  if (now >= estArr) state = 'landed'
  else if (now >= actualDep) state = 'inair'
  else if (now >= boardingAt) state = 'boarding'

  let progress = 0
  if (state === 'landed') progress = 1
  if (state === 'inair') progress = (now - actualDep) / (estArr - actualDep)

  return { state, delay, isDelayed: delay > 5, dep, arr, actualDep, estArr, boardingAt, progress }
}

// ---------- terminals, gates, belt ----------

const terminalOf = (airport = '') => airport.match(/T-?(\d)/)?.[1] ?? ''

// -> { dep: { terminal, gate, boarding }, arr: { terminal, gate, belt } }
//   change = the saved reschedule (it knows the terminals of the new flight) or null
export function airportInfo(flight, route, status, change) {
  const depSeed = hash(`${flight.code}|${flight.date}|dep`)
  const arrSeed = hash(`${flight.code}|${flight.date}|arr`)
  return {
    dep: {
      terminal: change?.fromTerminal || terminalOf(route.from.airport) || String(1 + (depSeed % 3)),
      gate: `${1 + (depSeed % 40)}${'ABC'[depSeed % 3]}`,
      boarding: clock(status.boardingAt),
    },
    arr: {
      terminal: change?.toTerminal || terminalOf(route.to.airport) || String(1 + (arrSeed % 3)),
      gate: String(1 + (arrSeed % 20)),
      belt: String(1 + (arrSeed % 12)),
    },
  }
}

// ---------- the texts of the cards ----------

// "Flight Status" card -> { tone: 'green' | 'amber' | 'blue', headline, message }
export function describePunctuality(status, flight, original) {
  const flown = status.state === 'inair' || status.state === 'landed'
  if (original && !flown) {
    return {
      tone: 'blue',
      headline: 'Rescheduled',
      message: `You changed this flight from ${original.code} on ${shortDate(original.date)} (${original.depTime}) to ${flight.code} on ${shortDate(flight.date)} (${flight.depTime}).`,
    }
  }
  if (status.state === 'landed') {
    return { tone: 'green', headline: 'Landed', message: `Your flight landed at ${clock(status.estArr)}${status.isDelayed ? `, ${status.delay} minutes late` : ''}.` }
  }
  if (status.isDelayed) {
    return { tone: 'amber', headline: `Delayed by ${status.delay} min`, message: `Your flight is running ${status.delay} minutes behind schedule.` }
  }
  return { tone: 'green', headline: 'On Time', message: 'Your flight is running as per schedule.' }
}

// "In Air" card -> { title, text, leftNote, rightNote }
export function describeProgress(status, info, route) {
  switch (status.state) {
    case 'landed':
      return { title: 'Landed', text: `Flight landed at ${route.to.code}.`, leftNote: 'Departed', rightNote: 'Arrived' }
    case 'inair':
      return {
        title: 'In Air',
        text: status.isDelayed ? `Flight is running ${status.delay} minutes behind schedule.` : 'Boarding completed, flight is on schedule.',
        leftNote: 'Departed',
        rightNote: 'Arriving',
      }
    case 'boarding':
      return { title: 'Boarding', text: `Boarding is open at gate ${info.dep.gate}.`, leftNote: 'Scheduled', rightNote: 'Arriving' }
    default:
      return { title: 'Scheduled', text: `Departure is scheduled for ${clock(status.dep)}.`, leftNote: 'Scheduled', rightNote: 'Arriving' }
  }
}

// The small coloured labels at the bottom of the "Terminal & Gate Information" card.
export function describeBoarding(status) {
  if (status.state === 'scheduled') return { text: 'Boarding not started', tone: 'slate' }
  if (status.state === 'boarding') return { text: 'Boarding now', tone: 'amber' }
  return { text: 'Boarding completed', tone: 'green' }
}
