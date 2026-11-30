import { Building2 } from 'lucide-react'
import InfoCard from './InfoCard'

const PILL_TONES = {
  green: 'bg-green-100 text-green-800',
  amber: 'bg-amber-100 text-amber-800',
  slate: 'bg-slate-100 text-slate-500',
}

// One side of the card: "Departure (DEL)" + 3 rows + a small coloured label.   rows = [[label, value], ...]
function Column({ title, rows, pill, className = '' }) {
  return (
    <div className={className}>
      <h3 className="text-xs font-bold leading-4 text-slate-900">{title}</h3>
      <dl className="mt-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex h-[26px] items-center justify-between text-xs">
            <dt className="text-slate-400">{label}</dt>
            <dd className="font-bold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-3.5 inline-block rounded-md px-3 py-1.5 text-[11px] font-medium leading-3 ${PILL_TONES[pill.tone]}`}>{pill.text}</p>
    </div>
  )
}

// "Terminal & Gate Information" card (Figma: 596 x 222).
//   info = airportInfo() result      route = { from, to }      status = computeStatus() result
//   departurePill / arrivalPill = { text, tone }
export default function TerminalGateCard({ info, route, status, departurePill, arrivalPill }) {
  const landed = status.state === 'landed'

  return (
    <InfoCard title="Terminal & Gate Information" icon={Building2}>
      <div className="mt-4 grid grid-cols-2">
        <Column
          className="pr-3"
          title={`Departure (${route.from.code})`}
          rows={[['Terminal', info.dep.terminal], ['Gate', info.dep.gate], ['Boarding Time', info.dep.boarding]]}
          pill={departurePill}
        />
        <Column
          className="border-l border-[#F1F5F9] pl-6"
          title={`Arrival (${route.to.code})`}
          rows={[['Terminal', info.arr.terminal], ['Gate', info.arr.gate], ['Baggage Belt', landed ? info.arr.belt : '—']]}
          pill={arrivalPill}
        />
      </div>
    </InfoCard>
  )
}
