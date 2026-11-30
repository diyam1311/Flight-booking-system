import { Calendar } from 'lucide-react'
import { formatDay, formatWeekday } from '@/utils/dates'
import { findCity, cities } from '../data/searchOptions'

export function CityField({ label, value, onChange, showCode = false, nameClass = 'text-2xl' }) {
  const city = findCity(value)
  return (
    <div className="relative min-w-0">
      <p className="text-[10px] font-medium tracking-widest text-slate-400">{label}</p>
      <p className={`font-semibold leading-8 ${nameClass}`}>{showCode ? `${city.city} (${city.code})` : city.city}</p>
      <p className="truncate text-xs text-slate-400">{city.airport}</p>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {cities.map((c) => <option key={c.code} value={c.code}>{c.city} ({c.code})</option>)}
      </select>
    </div>
  )
}

export function DateField({ label, value, faded, dayClass = 'text-lg', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label}: ${formatDay(value)}. Open calendar`}
      className={`block w-full text-left ${faded ? 'opacity-40' : ''}`}
    >
      <span className="flex items-center justify-between text-[10px] font-medium tracking-widest text-slate-400">
        {label} <Calendar size={12} />
      </span>
      <span className={`block font-semibold ${dayClass}`}>{formatDay(value)}</span>
      <span className="block text-[10px] text-slate-400">{formatWeekday(value)}</span>
    </button>
  )
}
