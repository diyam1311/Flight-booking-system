import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarClock, Plane, SearchX, TriangleAlert } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PATHS } from '@/config/paths'
import FlightDetailsCard from '../components/FlightDetailsCard'
import FlightNotice from '../components/FlightNotice'
import FlightSearchCard from '../components/FlightSearchCard'
import ProgressCard from '../components/ProgressCard'
import RouteCard from '../components/RouteCard'
import StatusCard from '../components/StatusCard'
import StatusMessage from '../components/StatusMessage'
import TerminalGateCard from '../components/TerminalGateCard'
import TimelineCard from '../components/TimelineCard'
import { useFlightStatus } from '../hooks/useFlightStatus'
import { formatFlightNo, shortDate } from '../utils/format'
import { airportInfo, computeStatus, describeBoarding, describePunctuality, describeProgress } from '../utils/statusRules'

// The cards of one tracked flight. result = a 'found' result of flightStatusService.findFlight().
function FlightCards({ result, now }) {
  const { flight, original, change, route, cabin } = result
  const status = useMemo(() => computeStatus(flight, now), [flight, now]) // moves on by itself, `now` changes every 30 seconds
  const info = airportInfo(flight, route, status, change)

  return (
    <>
      <p className="inline-flex h-11 min-w-[136.5px] items-center justify-center rounded-xl bg-navy px-2 text-xs font-bold text-white">Live Status</p>

      <div className="mt-10 grid gap-6 lg:ml-2.5 lg:max-w-[1216px] lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-6">
          <StatusCard punctuality={describePunctuality(status, flight, original)} />
          <TimelineCard status={status} flight={flight} route={route} />
          <FlightDetailsCard flight={flight} cabin={cabin} />
        </div>
        <div className="flex flex-col gap-6">
          <ProgressCard info={describeProgress(status, info, route)} progress={status.progress} route={route} />
          <TerminalGateCard
            info={info}
            route={route}
            status={status}
            departurePill={describeBoarding(status)}
            arrivalPill={status.state === 'landed' ? { text: 'Arrived', tone: 'green' } : { text: 'Not available yet', tone: 'slate' }}
          />
          <RouteCard route={route} flight={flight} status={status} />
        </div>
      </div>

      <div className="mt-9 lg:ml-2.5 lg:max-w-[1216px]"><FlightNotice /></div>
    </>
  )
}

// "View Flight Status": /flight-status?flight=IN102&date=2026-12-12
// Opened from the "Flight Status" tab of the homepage and the "Flights" link of the navbar.
// Only flights the user booked can be tracked. A booking the user rescheduled shows its NEW flight and date.
export default function FlightStatusPage() {
  const { user } = useAuth()
  const { flight, date, loading, result, now, search } = useFlightStatus(user)

  let content = null
  if (!loading && !result) {
    content = (
      <StatusMessage icon={Plane} title="No flights to track yet">
        Enter a flight number and date above. Only flights from your bookings can be tracked.
      </StatusMessage>
    )
  } else if (result?.kind === 'found') {
    content = <FlightCards result={result} now={now} />
  } else if (result?.kind === 'rescheduled') {
    content = (
      <StatusMessage
        icon={CalendarClock}
        title="This flight was rescheduled"
        action={{ label: 'View updated flight', onClick: () => search(result.flight.code, result.flight.date) }}
      >
        You moved this booking from {formatFlightNo(flight)} on {shortDate(date)} to {result.flight.code} on {shortDate(result.flight.date)}, departing {result.flight.depTime}.
      </StatusMessage>
    )
  } else if (result?.kind === 'not-found') {
    content = (
      <StatusMessage icon={SearchX} title="Flight not found">
        We could not find flight {formatFlightNo(flight)} on {shortDate(date)} in your bookings. Check the flight number and date and try again.
      </StatusMessage>
    )
  } else if (result?.kind === 'error') {
    content = (
      <StatusMessage icon={TriangleAlert} title="Could not load the flight status" action={{ label: 'Try again', onClick: () => search(flight, date) }}>
        Something went wrong. Please try again.
      </StatusMessage>
    )
  }

  return (
    <main className="px-4 pb-8 pt-14 md:px-6 xl:px-0">
      <div className="mx-auto max-w-[1240px]">
        <Link to={PATHS.home} className="inline-flex items-center gap-1 text-[11px] leading-4 text-slate-500 hover:text-brand">
          <ArrowLeft size={11} aria-hidden="true" /> Back to Flight Status
        </Link>

        <header className="mt-12">
          <h1 className="text-3xl font-bold leading-10 text-slate-900 sm:text-[40px] sm:leading-[48px]">View Flight Status</h1>
          <p className="text-sm leading-4 text-slate-800">Track your flight in real time and get the latest updates.</p>
        </header>

        <FlightSearchCard key={`${flight}|${date}`} flight={flight} date={date} busy={loading} onSearch={search} />

        <div className="mt-14 lg:mt-[74px]">
          {loading ? <div className="min-h-[300px]" aria-busy="true" /> : content}
        </div>
      </div>
    </main>
  )
}
