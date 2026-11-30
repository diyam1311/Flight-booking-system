import { AIRLINE_OPTIONS, CABIN_OPTIONS, SEAT_OPTIONS } from '../data/preferenceOptions'
import { ChevronDown } from 'lucide-react'

// Inside the "Travel Preferences" card: cabin class, seat and airline.   form = the choices, onChange(name, value)
export default function TravelPreferences({ form, onChange }) {
  return (
    <div className="grid gap-3 px-[22px] pb-[19px] pt-4 sm:grid-cols-3">
      <PreferenceSelect id="pref-cabin" label="Cabin class" value={form.cabin} onChange={(v) => onChange('cabin', v)} options={CABIN_OPTIONS} />
      <PreferenceSelect id="pref-seat" label="Seat" value={form.seat} onChange={(v) => onChange('seat', v)} options={SEAT_OPTIONS} />
      <PreferenceSelect id="pref-airline" label="Preferred airline" value={form.airline} onChange={(v) => onChange('airline', v)} options={AIRLINE_OPTIONS} />
    </div>
  )
}

// A label with a drop-down under it (Figma fields: 40 high, radius 12, 1px border, 12px text).
//   options : ['Economy', ...]  or  [{ value: '', label: 'No preference' }, ...]
function PreferenceSelect({ id, label, value, onChange, options }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-medium leading-4 text-slate-600">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-full appearance-none rounded-xl border border-[#E2E8F0] bg-slate-50/50 px-3 pr-9 text-xs text-slate-700 outline-none transition focus:border-brand"
        >
          {options.map((option) => {
            const { value: v, label: text } = typeof option === 'string' ? { value: option, label: option } : option
            return <option key={v} value={v}>{text}</option>
          })}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
      </div>
    </div>
  )
}
