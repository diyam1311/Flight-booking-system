import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

// One block of the sidebar (title + arrow). Click the title to fold / unfold it.
export function FilterSection({ title, icon: Icon, children }) {
  const [open, setOpen] = useState(true)
  return (
    <section className="border-b border-slate-100 py-4 first:pt-0 last:border-b-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-xs font-semibold"
      >
        <span className="flex items-center gap-2"><Icon size={12} className="text-brand" /> {title}</span>
        <ChevronDown size={12} className={`text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </section>
  )
}

// One tick box row:  [x] Morning (9am - 12pm)                (10)
//  hint:  grey text after the name       count: number of flights shown on the right
export function CheckOption({ label, hint, count, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between py-1.5 text-[11px] text-slate-700">
      <span className="flex items-center gap-2">
        <input type="checkbox" checked={checked} onChange={onChange} className="h-3.5 w-3.5 accent-brand" />
        <span>
          {label} {hint && <span className="text-slate-400">({hint})</span>}
        </span>
      </span>
      <span className="text-[10px] text-slate-400">({count})</span>
    </label>
  )
}
