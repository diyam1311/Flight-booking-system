import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { findFlight, getDefaultFlight } from '../services/flightStatusService'
import { normalizeFlightNo } from '../utils/format'

// The current time, refreshed every few seconds so the status moves on by itself (boarding -> in air -> landed).
function useNow(everyMs) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), everyMs)
    return () => clearInterval(timer)
  }, [everyMs])
  return now
}

// Everything the Flight Status page needs.
// The flight and date live in the URL (?flight=IN102&date=2026-12-12): a refresh keeps the result and the link can be shared.
// When the page opens without them, the user's next flight is filled in.
//   result : null (nothing to show) | { kind: 'found' | 'rescheduled' | 'not-found' | 'error', ... }  (see flightStatusService.js)
//   search(flightNo, date) : the "Show Flights" button
export function useFlightStatus(user) {
  const [params, setParams] = useSearchParams()
  const flight = params.get('flight') ?? ''
  const date = params.get('date') ?? ''
  const [state, setState] = useState({ loading: true, result: null })
  const now = useNow(30 * 1000)

  useEffect(() => {
    let ignore = false // do not set state if the user already left or searched again
    if (flight && date) {
      setState({ loading: true, result: null })
      findFlight(user, flight, date)
        .then((result) => !ignore && setState({ loading: false, result }))
        .catch(() => !ignore && setState({ loading: false, result: { kind: 'error' } }))
    } else {
      getDefaultFlight(user)
        .then((next) => {
          if (ignore) return
          if (next) setParams({ flight: next.flightNo, date: next.date }, { replace: true }) // this effect then runs again with the flight filled in
          else setState({ loading: false, result: null })
        })
        .catch(() => !ignore && setState({ loading: false, result: { kind: 'error' } }))
    }
    return () => { ignore = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, flight, date])

  const search = (flightNo, searchDate) => setParams({ flight: normalizeFlightNo(flightNo), date: searchDate })

  return { flight, date, loading: state.loading, result: state.result, now, search }
}
