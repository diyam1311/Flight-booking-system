import { MapPin, Play } from 'lucide-react'
import { distanceKm } from '../data/routeDistances'
import { clock } from '../utils/format'
import InfoCard from './InfoCard'

// "Travel Route" card (Figma: 596 x 227): the two cities with a dashed line, then distance, duration and route.
export default function RouteCard({ route, flight, status }) {
  const km = distanceKm(route.from.code, route.to.code)

  return (
    <InfoCard title="Travel Route" icon={MapPin}>
      <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-x-3 rounded-xl border border-[#F1F5F9] bg-slate-50 p-4">
        <p className="text-[13px] font-bold leading-[18px] text-slate-900">{route.from.code}</p>
        <span />
        <p className="text-right text-[13px] font-bold leading-[18px] text-slate-900">{route.to.code}</p>

        <p className="text-[11px] leading-4 text-slate-400">{route.from.city}</p>
        <span className="relative flex items-center" aria-hidden="true">
          <span className="w-full border-t border-dashed border-slate-300" />
          <Play size={8} className="absolute left-1/2 -translate-x-1/2 fill-blue-600 text-blue-600" />
        </span>
        <p className="text-right text-[11px] leading-4 text-slate-400">{route.to.city}</p>

        <p className="text-[10px] leading-4 text-slate-300">Departs {clock(status.dep)}</p>
        <span />
        <p className="text-right text-[10px] leading-4 text-slate-300">Arrives {clock(status.arr)}</p>
      </div>

      <dl className="mt-4 grid grid-cols-3 border-t border-[#F1F5F9] pt-3 text-center">
        <Stat label="Distance" value={km ? `${km.toLocaleString('en-IN')} km` : '—'} />
        <Stat label="Duration" value={flight.duration} />
        <Stat label="Route" value={`${route.from.code} → ${route.to.code}`} valueClass="text-blue-600" />
      </dl>
    </InfoCard>
  )
}

function Stat({ label, value, valueClass = 'text-slate-900' }) {
  return (
    <div>
      <dt className="text-[11px] leading-4 text-slate-400">{label}</dt>
      <dd className={`text-xs font-bold leading-4 ${valueClass}`}>{value}</dd>
    </div>
  )
}
