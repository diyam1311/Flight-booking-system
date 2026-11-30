import { ArrowRight, Navigation } from 'lucide-react'
import { CARD_CLASS } from './InfoCard'

// "In Air" card (Figma: 596 x 161): where the plane is between the two airports.
//   info = { title, text, leftNote, rightNote } from describeProgress()     progress = 0 to 1     route = { from, to }
export default function ProgressCard({ info, progress, route }) {
  const percent = Math.round(Math.min(Math.max(progress, 0), 1) * 100)

  return (
    <section className={`${CARD_CLASS} pb-7`}>
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600">
          <Navigation size={14} className="fill-current" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-bold leading-5 text-slate-900">{info.title}</h2>
          <p className="text-[11px] leading-4 text-slate-400">{info.text}</p>
        </div>
      </div>

      <div className="mt-4 px-2">
        <div className="relative flex h-5 items-center" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Flight progress">
          <div className="h-1 w-full rounded-full bg-slate-100" />
          <div className="absolute left-0 h-1 rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
          <span
            className="absolute grid h-5 w-5 place-items-center rounded-full bg-blue-600 text-white"
            style={{ left: `${percent}%`, transform: `translateX(-${percent}%)` }}
          >
            <ArrowRight size={10} strokeWidth={3} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-1.5 flex justify-between">
          <div>
            <p className="text-[13px] font-bold leading-[18px] text-slate-900">{route.from.code}</p>
            <p className="text-[11px] leading-4 text-slate-400">{info.leftNote}</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-bold leading-[18px] text-slate-900">{route.to.code}</p>
            <p className="text-[11px] leading-4 text-slate-400">{info.rightNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
