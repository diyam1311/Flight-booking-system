import { Info } from 'lucide-react'

// The thin blue bar under the cards. BACKEND: the airport rules can come from the API later.
export default function FlightNotice() {
  return (
    <p role="note" className="flex min-h-11 items-center gap-2 rounded-xl border border-[#E2E8F0]/80 bg-blue-50/60 px-5 py-2 text-[11px] leading-4 text-slate-600">
      <Info size={12} className="shrink-0 text-blue-500" aria-hidden="true" />
      Please arrive at the airport at least 2 hours before scheduled departure for domestic flights. Gate closures occur 25 minutes prior to departure.
    </p>
  )
}
