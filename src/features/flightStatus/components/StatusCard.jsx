import { CalendarClock, Check, Clock } from 'lucide-react'
import { CARD_CLASS } from './InfoCard'

// The coloured box inside the card: green = fine, amber = late, blue = the user rescheduled.
const TONES = {
  green: { box: 'border-green-100 bg-green-50', dot: 'bg-green-600', icon: Check },
  amber: { box: 'border-amber-100 bg-amber-50', dot: 'bg-amber-500', icon: Clock },
  blue: { box: 'border-blue-100 bg-blue-50', dot: 'bg-blue-600', icon: CalendarClock },
}

// "Flight Status" card (Figma: 596 x 174).   punctuality = { tone, headline, message } from describePunctuality()
export default function StatusCard({ punctuality }) {
  const { tone, headline, message } = punctuality
  const { box, dot, icon: Icon } = TONES[tone]

  return (
    <section className={CARD_CLASS}>
      <h2 className="text-base font-bold leading-6 text-slate-900">Flight Status</h2>
      <p className="mt-1 text-[11px] leading-4 text-slate-400">Real-time updates for your flight.</p>

      <div className={`mt-4 flex items-center gap-3 rounded-xl border px-4 py-[18px] ${box}`}>
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-white ${dot}`}>
          <Icon size={14} strokeWidth={3} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-5 text-slate-900">{headline}</p>
          <p className="text-[11px] leading-4 text-slate-600">{message}</p>
        </div>
      </div>
    </section>
  )
}
