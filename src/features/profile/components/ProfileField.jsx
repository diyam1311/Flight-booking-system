// Shared look of the profile fields (Figma: box 48 high, radius 12, 1px border, label 11px capitals).
export const FIELD_BOX_CLASS =
  'relative flex h-12 w-full items-center justify-between gap-2 rounded-xl border bg-white px-4 text-sm font-medium text-slate-800 outline-none transition focus-within:border-brand'

export const fieldBorder = (error) => (error ? 'border-red-400' : 'border-[#E5EAF1]')

// A label on top, the field (children) below and an error message under it.
export default function ProfileField({ id, label, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block pl-1 text-[11px] font-medium uppercase leading-4 tracking-wide text-slate-500">{label}</label>
      {children}
      {error && <p role="alert" className="mt-1 pl-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}
