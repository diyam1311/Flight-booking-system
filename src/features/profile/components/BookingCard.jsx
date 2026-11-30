import { Plane } from 'lucide-react'
import { findCity } from '@/features/search/data/searchOptions'
import { ticketDate } from '@/features/ticket/utils/ticketView'
import CityThumb from '@/features/manageBooking/components/CityThumb'
import { time12 } from '@/features/manageBooking/utils/bookingText'

const STATUS_STYLES = {
  Confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-600',
  Upcoming: 'border-amber-200 bg-amber-50 text-amber-600',
}

// One booking of "Active Bookings" / "Upcoming Trips" (Figma: radius 12.7, border 0.79, padding 16).
//   booking : a booking (see ticket/services/ticketService.js)     status : 'Confirmed' or 'Upcoming'
//   onOpen(booking) : "View / Manage" -> the My Booking page
// "Booking Reference" is booking.id, the same ID that the e-ticket shows.
export default function BookingCard({ booking, status, onOpen }) {
  const { flight, search } = booking

  return (
    <li className="flex flex-wrap items-center gap-y-3 rounded-xl border-[0.79px] border-[#E5E7EB] bg-white p-4 shadow-[0_0.79px_1.58px_rgba(0,0,0,0.05)] lg:flex-nowrap">
      {/* small picture of the city you leave from */}
      <CityThumb code={flight.fromCode} />

      {/* route: from -> to */}
      <div className="flex w-full min-w-0 items-center justify-between gap-2 sm:min-w-[260px] sm:flex-1 sm:gap-4">
        <Place code={flight.fromCode} date={ticketDate(search.depart)} time={time12(flight.depTime)} />
        <span className="flex flex-1 items-center text-navy" aria-hidden="true">
          <span className="h-px flex-1 border-t border-dotted border-slate-300" />
          <Plane size={14} className="mx-2 shrink-0 fill-current" />
          <span className="h-px flex-1 border-t border-dotted border-slate-300" />
        </span>
        <Place code={flight.toCode} date={ticketDate(search.depart)} time={time12(flight.arrTime)} />
      </div>

      <Info label="Booking Reference" className="lg:w-[138px] lg:pl-8">{booking.id}</Info>
      <Info label="Status" className="lg:pr-2">
        <span className={`inline-block rounded-full border px-3 py-0.5 text-[9px] font-medium leading-[14px] ${STATUS_STYLES[status] ?? STATUS_STYLES.Upcoming}`}>{status}</span>
      </Info>

      <button
        type="button"
        onClick={() => onOpen(booking)}
        className="ml-auto flex h-6 w-[100px] shrink-0 items-center justify-center rounded-md border border-navy text-[10px] font-semibold text-navy hover:bg-slate-50 lg:ml-2"
      >
        View / Manage
      </button>
    </li>
  )
}

function Place({ code, date, time }) {
  return (
    <div className="w-[35%] max-w-[100px] shrink-0">
      <p className="text-[11px] font-bold leading-[15px]">{findCity(code)?.city ?? code} ({code})</p>
      <p className="text-[9px] leading-[12px] text-slate-400">{date}</p>
      <p className="text-[10px] font-bold leading-[14px]">{time}</p>
    </div>
  )
}

// small grey label with a value under it; a thin line on its left (Figma)
function Info({ label, className = '', children }) {
  return (
    <div className={`flex shrink-0 flex-col justify-center gap-0.5 border-l border-slate-200 px-5 lg:h-[44px] ${className}`}>
      <p className="text-[8px] leading-[11px] text-slate-400">{label}</p>
      <div className="text-[11px] font-bold leading-[15px]">{children}</div>
    </div>
  )
}
