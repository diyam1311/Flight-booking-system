// A centered message card: "Flight not found", "This flight was rescheduled" ... with an optional button.
//   icon : a lucide icon      title / children : the texts      action : { label, onClick } or nothing
export default function StatusMessage({ icon: Icon, title, children, action }) {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col items-center rounded-2xl border border-[#E2E8F0]/80 bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      <span className="grid h-12 w-12 place-items-center rounded-full border border-orange-300 text-brand">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{children}</p>
      {action && (
        <button type="button" onClick={action.onClick} className="mt-5 h-10 rounded-xl bg-navy px-6 text-xs font-semibold text-white hover:bg-navy/90">
          {action.label}
        </button>
      )}
    </div>
  )
}
