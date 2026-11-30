import { Trash2 } from 'lucide-react'
import { travellerInitials, travellerKind, travellerSubtitle } from '../utils/travellerRules'

// The small coloured label next to the name.
const BADGES = {
  adult: { label: 'Adult', className: 'bg-sky-50 text-sky-600' },
  child: { label: 'Child', className: 'bg-green-100 text-green-600' },
  infant: { label: 'Infant', className: 'bg-amber-100 text-amber-700' },
}

// One saved passenger (Figma: 78 high, radius 10, padding 8 / 18).
//   selected : the radio button is filled      onSelect() : radio clicked      onRemove() : red bin clicked
export default function TravellerRow({ traveller, selected, onSelect, onRemove }) {
  const name = `${traveller.first} ${traveller.last}`
  const badge = BADGES[travellerKind(traveller.dob)]

  return (
    <li className="flex min-h-[78px] items-center gap-4 rounded-[10px] bg-white px-[18px] py-2 shadow-[0_1px_3px_rgba(15,23,42,0.08)]">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-600 to-indigo-800 text-sm font-bold text-white">
        {travellerInitials(traveller)}
      </span>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2">
          <span className="truncate text-lg font-bold leading-6 text-slate-900">{name}</span>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium leading-none ${badge.className}`}>{badge.label}</span>
        </p>
        <p className="truncate text-[13px] leading-[18px] text-slate-500">{travellerSubtitle(traveller)}</p>
      </div>

      <div className="flex shrink-0 items-center gap-3.5">
        <button
          type="button"
          role="radio"
          aria-checked={selected}
          aria-label={`Use ${name} as the main passenger`}
          onClick={onSelect}
          className="grid h-5 w-5 place-items-center rounded-full border-2 border-slate-200"
        >
          {selected && <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />}
        </button>
        <button type="button" onClick={onRemove} aria-label={`Remove ${name}`} className="rounded-md p-1 text-red-500 hover:bg-red-50">
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  )
}
