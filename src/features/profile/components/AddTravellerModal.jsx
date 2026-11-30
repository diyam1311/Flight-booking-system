import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { todayISO } from '@/utils/dates'
import { GENDERS, NATIONALITIES } from '@/features/booking/data/bookingOptions'
import { DOCUMENT_TYPES } from '../data/travellerOptions'
import { EMPTY_TRAVELLER, buildTraveller, validateTraveller } from '../utils/travellerRules'

// Look of the fields (Figma: 40 high, radius 12, 1px border, 12px text, label 11px).
const INPUT_CLASS = 'h-10 w-full rounded-xl border bg-slate-50/50 px-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-brand'
const borderOf = (error) => (error ? 'border-red-400' : 'border-[#E2E8F0]')

// A label on top, the field below and the error message under it.
function Field({ id, label, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-medium leading-4 text-slate-600">{label}</label>
      {children}
      {error && <p role="alert" className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  )
}

// A normal <select> with our own arrow. options = ['Male', ...] or [{ value, label }].
function SelectInput({ id, value, onChange, options, error }) {
  return (
    <div className="relative">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error)} className={`${INPUT_CLASS} ${borderOf(error)} appearance-none pr-9 ${value ? '' : 'text-slate-500'}`}>
        <option value="" disabled>Select</option>
        {options.map((o) => {
          const { value: v, label } = typeof o === 'string' ? { value: o, label: o } : o
          return <option key={v} value={v}>{label}</option>
        })}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
    </div>
  )
}

// "Add Passenger" popup (Figma: max 860 wide, padding 24, radius 20, gap 20).
//   onSave(traveller) : saves it (a Promise; throws Error('duplicate') if already saved).  The page closes the popup.
//   onClose() : Cancel / Escape / click outside
export default function AddTravellerModal({ onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_TRAVELLER)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // set('first', 'Piyush')
  const set = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSaveError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validateTraveller(form)
    setErrors(found)
    if (Object.keys(found).length) return
    setSaving(true)
    try {
      await onSave(buildTraveller(form))
    } catch (error) {
      setSaveError(error.message === 'duplicate' ? 'This passenger is already saved.' : 'Could not save the passenger. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex overflow-y-auto bg-black/40 p-4" onClick={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-passenger-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        noValidate
        className="m-auto flex w-full max-w-[860px] flex-col gap-5 rounded-[20px] border border-[#E2E8F0] bg-white p-6 shadow-xl"
      >
        <div>
          <h2 id="add-passenger-title" className="text-lg font-bold leading-6 text-slate-900">Add Passenger</h2>
          <p className="text-[10px] leading-[14px] text-slate-400">Add traveller details for a faster booking experience.</p>
        </div>
        <hr className="-mt-2 border-[#F1F5F9]" />

        <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
          <Field id="tr-first" label="First Name *" error={errors.first}>
            <input id="tr-first" value={form.first} onChange={(e) => set('first', e.target.value)} maxLength={30} autoFocus autoComplete="off" placeholder="First name" className={`${INPUT_CLASS} ${borderOf(errors.first)}`} />
          </Field>
          <Field id="tr-last" label="Last Name *" error={errors.last}>
            <input id="tr-last" value={form.last} onChange={(e) => set('last', e.target.value)} maxLength={30} autoComplete="off" placeholder="Last name" className={`${INPUT_CLASS} ${borderOf(errors.last)}`} />
          </Field>

          <Field id="tr-dob" label="Date of Birth *" error={errors.dob}>
            <input id="tr-dob" type="date" value={form.dob} max={todayISO()} onChange={(e) => set('dob', e.target.value)} className={`${INPUT_CLASS} ${borderOf(errors.dob)}`} />
          </Field>
          <Field id="tr-gender" label="Gender *" error={errors.gender}>
            <SelectInput id="tr-gender" value={form.gender} onChange={(v) => set('gender', v)} options={GENDERS} error={errors.gender} />
          </Field>

          <Field id="tr-nationality" label="Nationality *" error={errors.nationality}>
            <SelectInput id="tr-nationality" value={form.nationality} onChange={(v) => set('nationality', v)} options={NATIONALITIES} error={errors.nationality} />
          </Field>
          <div className="hidden sm:block" />

          <Field id="tr-doc-type" label="Document Type *" error={errors.docType}>
            <SelectInput id="tr-doc-type" value={form.docType} onChange={(v) => set('docType', v)} options={DOCUMENT_TYPES.map((d) => d.value)} error={errors.docType} />
          </Field>
          <Field id="tr-doc-number" label="Document Number *" error={errors.docNumber}>
            <input id="tr-doc-number" value={form.docNumber} onChange={(e) => set('docNumber', e.target.value)} maxLength={20} autoComplete="off" placeholder="Enter document number" className={`${INPUT_CLASS} ${borderOf(errors.docNumber)}`} />
          </Field>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase leading-4 tracking-wide text-slate-800">Contact Information</h3>
          <hr className="border-[#F1F5F9]" />
          <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
            <Field id="tr-mobile" label="Mobile no *" error={errors.mobile}>
              <input id="tr-mobile" type="tel" inputMode="tel" value={form.mobile} onChange={(e) => set('mobile', e.target.value)} maxLength={16} autoComplete="off" placeholder="+91 98765 43210" className={`${INPUT_CLASS} ${borderOf(errors.mobile)}`} />
            </Field>
            <Field id="tr-email" label="Email *" error={errors.email}>
              <input id="tr-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="off" placeholder="name@example.com" className={`${INPUT_CLASS} ${borderOf(errors.email)}`} />
            </Field>
          </div>
        </div>

        <hr className="border-[#F1F5F9]" />
        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2">
          {saveError && <p role="alert" className="mr-auto text-xs text-red-500">{saveError}</p>}
          <button type="button" onClick={onClose} className="text-xs font-medium text-slate-600 hover:text-slate-900">Cancel</button>
          <button type="submit" disabled={saving} className="h-10 w-[138px] rounded-xl bg-navy text-xs font-semibold text-white transition hover:bg-navy/90 disabled:opacity-70">
            {saving ? 'Saving...' : 'Save Passenger'}
          </button>
        </div>
      </form>
    </div>
  )
}
