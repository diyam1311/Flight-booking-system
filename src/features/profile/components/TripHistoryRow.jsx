import { ChevronRight } from 'lucide-react'
import { findCity } from '@/features/search/data/searchOptions'
import { shortDate } from '../utils/bookingGroups'

// One finished trip of "Trip History": "DEL → BOM  Delhi → Mumbai  · 12 Sep 2026  [Completed]  >"
// The whole row is a button that opens the My Booking page.   onOpen(booking)
export default function TripHistoryRow({ booking, onOpen }) {
  const { flight, search } = booking
  const fromCity = findCity(flight.fromCode)?.city ?? search.from.city
  const toCity = findCity(flight.toCode)?.city ?? search.to.city

  return (
    <li>
      <button type="button" onClick={() => onOpen(booking)} className="flex h-[54px] w-full items-center gap-3.5 px-5 text-left text-xs hover:bg-slate-50">
        <span className="shrink-0 font-bold text-slate-800">{flight.fromCode} → {flight.toCode}</span>
        <span className="truncate text-slate-400">{fromCity} → {toCity}</span>
        <span className="hidden shrink-0 text-slate-400 sm:inline">· {shortDate(search.depart)}</span>
        <span className="ml-auto shrink-0 rounded-full bg-[#F1F5F9] px-5 py-1 text-[11px] font-medium text-slate-600">Completed</span>
        <ChevronRight size={14} className="shrink-0 text-slate-400" aria-hidden="true" />
      </button>
    </li>
  )
}
