import { clock } from '../utils/format'
import InfoCard from './InfoCard'

// "Scheduled: 14:25 • Actual: 14:20" (the time of the 2nd part is bold and coloured)
function TimeLine({ scheduled, label, value, valueClass }) {
  return (
    <p className="text-[11px] leading-4 text-slate-400">
      Scheduled: <b className="font-bold text-slate-900">{scheduled}</b>
      <span className="mx-2">•</span>
      {label}: <b className={`font-bold ${valueClass}`}>{value}</b>
    </p>
  )
}

// One stop of the timeline: a dot on the line, the time, the airport and the lines under it.
function Stop({ time, title, dotClass, children }) {
  return (
    <li className="relative min-h-[42px]">
      <span className={`absolute -left-[33px] top-0.5 h-4 w-4 rounded-full ring-4 ${dotClass}`} aria-hidden="true" />
      <p className="flex items-baseline gap-2">
        <span className="text-[13px] font-bold leading-5 text-slate-900">{time}</span>
        <span className="text-[11px] font-semibold text-slate-700">{title}</span>
      </p>
      {children}
    </li>
  )
}

// "Flight Timeline" card (Figma: 596 x 257): departure, how long the flight takes, arrival.
//   status = computeStatus() result      flight = { duration }      route = { from, to }
export default function TimelineCard({ status, flight, route }) {
  const left = status.state === 'inair' || status.state === 'landed'
  const landed = status.state === 'landed'
  const lateClass = status.isDelayed ? 'text-amber-600' : 'text-green-600'

  return (
    <InfoCard title="Flight Timeline">
      <ol className="relative mt-4 flex flex-col gap-4 pl-10">
        <span className="absolute bottom-3 left-[14px] top-3 w-0.5 bg-slate-200" aria-hidden="true" />

        <Stop time={clock(status.dep)} title={`Departure (${route.from.code})`} dotClass={left ? 'bg-green-600 ring-green-100' : 'bg-slate-400 ring-slate-100'}>
          <TimeLine
            scheduled={clock(status.dep)}
            label={left ? 'Actual' : 'Estimated'}
            value={clock(status.actualDep)}
            valueClass={left ? lateClass : 'text-slate-900'}
          />
        </Stop>

        <li className="relative flex min-h-[60px] items-center">
          <span className="absolute -left-8 grid h-[15px] w-[15px] place-items-center rounded-full bg-blue-100" aria-hidden="true">
            <span className="h-1 w-1 rounded-full bg-blue-500" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wide text-blue-500">{flight.duration} duration</span>
        </li>

        <Stop time={clock(status.arr)} title={`Arrival (${route.to.code})`} dotClass={landed ? 'bg-green-600 ring-green-100' : 'bg-slate-400 ring-slate-100'}>
          <TimeLine
            scheduled={clock(status.arr)}
            label={landed ? 'Actual' : 'Estimated'}
            value={clock(status.estArr)}
            valueClass={landed ? lateClass : 'text-slate-900'}
          />
        </Stop>
      </ol>
    </InfoCard>
  )
}
