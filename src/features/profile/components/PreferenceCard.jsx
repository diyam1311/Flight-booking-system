import { ChevronDown } from 'lucide-react'

// A white card of the "My Preference" page: round orange icon, title, small text.
// expandable : the header is a button that opens / closes the children (open, onToggle).
// Not expandable : the children are always shown under a thin line.   Figma: header 71 high, radius 10.
export default function PreferenceCard({ id, icon: Icon, title, subtitle, expandable = false, open = true, onToggle, children }) {
  const header = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-orange-300 text-brand">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-5 text-slate-900">{title}</span>
        <span className="block text-[11px] leading-4 text-slate-500">{subtitle}</span>
      </span>
      {expandable && <ChevronDown size={16} className={`shrink-0 text-sky-500 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />}
    </>
  )
  const headerClass = 'flex min-h-[71px] w-full items-center gap-4 px-[18px] py-[13px] text-left'

  return (
    <section className="rounded-[10px] bg-white shadow-[0_0_2px_rgba(0,0,0,0.25)]">
      {expandable ? (
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`${id}-body`} className={headerClass}>{header}</button>
      ) : (
        <div className={headerClass}>{header}</div>
      )}
      {open && <div id={`${id}-body`} className="border-t border-[#F1F5F9]">{children}</div>}
    </section>
  )
}
