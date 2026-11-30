import { CreditCard, Plus, Zap } from 'lucide-react'
import { useState } from 'react'

// How each kind of saved payment looks. Add a new kind here (for example 'wallet') when the backend sends one.
const KINDS = {
  card: { icon: CreditCard, gap: 'gap-5' },
  upi: { icon: Zap, gap: 'gap-2' },
}

// "SAVED PAYMENTS": small pills (Figma: 42 high, fully round) + "Add New".
//   payments : [{ id, kind: 'card' | 'upi', label: 'HDFC Visa', detail: '···· 4242' }]
export default function SavedPayments({ payments, onChange }) {
  const [adding, setAdding] = useState(false)
  const [kind, setKind] = useState('upi')
  const [label, setLabel] = useState('')
  const [detail, setDetail] = useState('')

  const addPayment = (event) => {
    event.preventDefault()
    if (!label.trim() || !detail.trim()) return
    onChange([...payments, { id: `pay-${Date.now()}`, kind, label: label.trim(), detail: detail.trim() }])
    setLabel('')
    setDetail('')
    setAdding(false)
  }

  return (
    <section aria-labelledby="payments-title" className="flex flex-col gap-[11px]">
      <div className="flex items-center justify-between gap-2">
        <h2 id="payments-title" className="text-[11px] font-bold uppercase leading-4 tracking-wide text-slate-900">Saved Payments</h2>
        <p className="text-[10px] text-slate-500">{payments.length} Options Ready</p>
      </div>

      <ul className="flex flex-wrap gap-2">
        {payments.map(({ id, kind, label, detail }) => {
          const { icon: Icon, gap } = KINDS[kind] ?? KINDS.card
          return (
            <li key={id} className={`flex h-[42px] items-center rounded-full border border-[#E5EAF1] bg-white px-4 text-[13px] font-medium text-slate-800 ${gap}`}>
              <Icon size={15} className="shrink-0 text-emerald-700" />
              <span>{label}</span>
              <span className="text-[11px] font-normal text-slate-400">({detail})</span>
            </li>
          )
        })}
        <li>
          <button type="button" onClick={() => setAdding((open) => !open)} className="flex h-[42px] items-center gap-1 rounded-full border border-[#E5EAF1] bg-white px-4 text-[13px] text-slate-700 hover:border-brand">
            <Plus size={13} /> Add New
          </button>
        </li>
      </ul>

      {adding && (
        <form onSubmit={addPayment} className="flex flex-wrap items-end gap-2 rounded-xl border border-[#E5EAF1] bg-slate-50 p-3">
          <label className="flex flex-col gap-1 text-[10px] font-semibold text-slate-500">
            Type
            <select value={kind} onChange={(event) => setKind(event.target.value)} className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800">
              <option value="upi">UPI</option>
              <option value="card">Card</option>
            </select>
          </label>
          <label className="flex min-w-[120px] flex-1 flex-col gap-1 text-[10px] font-semibold text-slate-500">
            Name
            <input value={label} onChange={(event) => setLabel(event.target.value)} placeholder="e.g. Personal UPI" className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800" required />
          </label>
          <label className="flex min-w-[140px] flex-1 flex-col gap-1 text-[10px] font-semibold text-slate-500">
            UPI ID or card last 4 digits
            <input value={detail} onChange={(event) => setDetail(event.target.value)} placeholder="e.g. name@upi or 4242" className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-800" required />
          </label>
          <button type="submit" className="h-9 rounded-lg bg-navy px-3 text-xs font-semibold text-white">Add</button>
        </form>
      )}
    </section>
  )
}
