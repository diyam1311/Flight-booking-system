// The white card all the Flight Status boxes use (Figma: radius 16, 1px border, padding 20, soft shadow).
// title + icon are optional: a card can also hold only its own children.
export const CARD_CLASS = 'rounded-2xl border border-[#E2E8F0]/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]'

export default function InfoCard({ title, icon: Icon, children, className = '' }) {
  return (
    <section className={`${CARD_CLASS} ${className}`}>
      {title && (
        <h2 className="flex items-center gap-2 text-base font-bold leading-6 text-slate-900">
          {Icon && <Icon size={16} className="text-blue-500" aria-hidden="true" />}
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}
