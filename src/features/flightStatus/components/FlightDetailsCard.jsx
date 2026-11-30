import { ChevronsRight, FileText, Hash, Plane, PlaneTakeoff, User } from 'lucide-react'
import InfoCard from './InfoCard'

// "Flight Details" card (Figma: 596 x 266): a list of label + value rows.
//   flight = { airline, code, aircraft, stops }      cabin = 'Economy'
export default function FlightDetailsCard({ flight, cabin }) {
  const rows = [
    { icon: Plane, label: 'Airline', value: flight.airline },
    { icon: Hash, label: 'Flight Number', value: flight.code },
    { icon: PlaneTakeoff, label: 'Aircraft Type', value: flight.aircraft ?? '—' }, // BACKEND: the flight status API sends the aircraft
    { icon: User, label: 'Class', value: cabin },
    { icon: ChevronsRight, label: 'Stops', value: (flight.stops ?? '').replace(/\s+/g, '-') || '—' }, // "Non Stop" -> "Non-Stop"
  ]

  return (
    <InfoCard title="Flight Details" icon={FileText}>
      <ul className="mt-4">
        {rows.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex h-9 items-center justify-between gap-4 border-b border-[#F1F5F9] text-xs last:border-b-0">
            <span className="flex items-center gap-2 text-slate-500">
              <Icon size={14} className="text-slate-400" aria-hidden="true" /> {label}
            </span>
            <span className="font-bold text-slate-900">{value}</span>
          </li>
        ))}
      </ul>
    </InfoCard>
  )
}
