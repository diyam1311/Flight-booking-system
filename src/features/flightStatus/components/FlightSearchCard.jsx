import { useRef, useState } from 'react'
import { ArrowRight, Calendar, PlaneLanding } from 'lucide-react'
import { formatFlightNo, formatInputDate, isFlightLookup } from '../utils/format'

// Look of the two boxes (Figma: 60 high, radius 12, 1px border).
const FIELD_CLASS = 'flex h-[60px] w-full items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-7 text-sm font-bold text-slate-900 outline-none transition focus-within:border-brand'

// The white search box under the heading (Figma: 1200 x 134, radius 20, padding 37, shadow 0 8 40 8%).
//   flight / date : what is shown now ('IN102', '2026-12-12')     busy : waiting for the result
//   onSearch(flightNo, date) : "Show Flights"
// The page gives this component a new key when the URL changes, so the boxes always show what was searched.
export default function FlightSearchCard({ flight, date, busy, onSearch }) {
  const [flightText, setFlightText] = useState(/^ID\d{4}$/i.test(flight) ? flight.replace(/^ID/i, 'ID-') : formatFlightNo(flight))
  const [dateIso, setDateIso] = useState(date)
  const [error, setError] = useState('')
  const dateInput = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isFlightLookup(flightText)) return setError('Enter a flight number or booking ID, e.g. IN 102 or ID-3486')
    if (!dateIso) return setError('Select the flight date')
    setError('')
    return onSearch(flightText, dateIso)
  }

  // The real date box is invisible: our button opens its calendar and shows the date in the Figma format.
  const openCalendar = () => {
    const input = dateInput.current
    if (input?.showPicker) input.showPicker()
    else input?.focus()
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative mt-[45px] max-w-[1200px] rounded-[20px] bg-white p-5 pb-8 shadow-[0_8px_40px_rgba(0,0,0,0.08)] sm:p-[37px]"
    >
      <div className="grid gap-4 md:grid-cols-2 md:gap-[39px]">
        <label className={FIELD_CLASS}>
          <PlaneLanding size={16} className="shrink-0" aria-hidden="true" />
          <span className="sr-only">Flight number or booking ID</span>
          <input
            value={flightText}
            onChange={(e) => { setFlightText(e.target.value.toUpperCase()); setError('') }}
            maxLength={8}
            autoComplete="off"
            placeholder="Flight number or booking ID"
            className="min-w-0 flex-1 bg-transparent font-bold outline-none placeholder:font-medium placeholder:text-slate-400"
          />
        </label>

        <div className="relative">
          <button type="button" onClick={openCalendar} className={`${FIELD_CLASS} text-left`}>
            <Calendar size={16} className="shrink-0" aria-hidden="true" />
            <span className={dateIso ? '' : 'font-medium text-slate-400'}>{dateIso ? formatInputDate(dateIso) : 'Select flight date'}</span>
          </button>
          <input
            ref={dateInput}
            type="date"
            value={dateIso}
            onChange={(e) => { setDateIso(e.target.value); setError('') }}
            tabIndex={-1}
            aria-label="Flight date"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
          />
        </div>
      </div>

      {error && <p role="alert" className="mt-3 text-xs text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="absolute -bottom-[29px] right-4 flex h-[54.5px] w-[183px] items-center justify-center gap-2 rounded-[10px] bg-navy text-[13px] font-medium text-white shadow-md transition hover:bg-navy/90 disabled:opacity-70 sm:right-[29px]"
      >
        Show Flights <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  )
}
