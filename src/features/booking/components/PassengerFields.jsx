import { ChevronDown } from 'lucide-react'
import { GENDERS } from '../data/bookingOptions'

// Shared styles for the Traveller Details fields.
export const LABEL_CLASS = 'mb-1 block text-xs font-medium leading-4 text-slate-900 group-focus-within:text-brand'
export const BOX_CLASS = 'h-[38px] w-full rounded-lg border bg-white px-4 text-sm outline-none focus:border-brand'
export const ERROR_CLASS = 'mt-1 text-xs text-red-500'

export const borderClass = (error) => (error ? 'border-red-400' : 'border-slate-300')

// One labelled text box in the Figma size. Pass any normal <input> props (value, onChange, placeholder, type ...).
// autoComplete="new-password": Chrome ignores "off" for name / email boxes and fills in the user's own details,
// which is wrong when booking for someone else. Any other value can still be passed in to override this.
export function TextField({ id, label, error, ...inputProps }) {
  return (
    <div className="group">
      <label htmlFor={id} className={LABEL_CLASS}>{label}</label>
      <input
        id={id}
        name={id}
        autoComplete="new-password"
        aria-invalid={Boolean(error)}
        className={`${BOX_CLASS} placeholder:text-slate-400 ${borderClass(error)}`}
        {...inputProps}
      />
      {error && <p role="alert" className={ERROR_CLASS}>{error}</p>}
    </div>
  )
}

// One labelled drop-down (a real <select>, so it works with the keyboard and on phones).
export function SelectField({ id, label, hideLabel = false, value, options, placeholder, onChange, error, className = '' }) {
  return (
    <div className={`group ${className}`}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : LABEL_CLASS}>{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          className={`${BOX_CLASS} cursor-pointer appearance-none pr-9 ${borderClass(error)} ${value ? '' : 'text-slate-400'}`}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => <option key={option} value={option} className="text-slate-900">{option}</option>)}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
      </div>
      {error && <p role="alert" className={ERROR_CLASS}>{error}</p>}
    </div>
  )
}

// Male / Female / Other radio buttons. `name` must be different for every passenger.
export function GenderField({ name, value, onChange, error }) {
  return (
    <fieldset aria-invalid={Boolean(error)}>
      <legend className="mb-1 text-xs font-medium leading-4 text-slate-900">Gender</legend>
      <div className="flex h-[38px] items-center gap-8 text-sm">
        {GENDERS.map((gender) => (
          <label key={gender} className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={name}
              value={gender}
              checked={value === gender}
              onChange={() => onChange(gender)}
              className="h-4 w-4 accent-[#013172]"
            />
            {gender}
          </label>
        ))}
      </div>
      {error && <p role="alert" className={ERROR_CLASS}>{error}</p>}
    </fieldset>
  )
}
