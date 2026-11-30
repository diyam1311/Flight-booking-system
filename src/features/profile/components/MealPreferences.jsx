import { MEAL_OPTIONS } from '../data/preferenceOptions'

// Inside the "Meal Preferences" card: one round button per meal type, the chosen one is orange.
//   form = the choices, onChange(name, value)
export default function MealPreferences({ form, onChange }) {
  return (
    <div role="radiogroup" aria-label="Meal type" className="flex flex-wrap gap-2 px-[22px] pb-[19px] pt-4">
      {MEAL_OPTIONS.map((option) => {
        const { value, label } = typeof option === 'string' ? { value: option, label: option } : option
        const chosen = form.meal === value
        return (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={chosen}
            onClick={() => onChange('meal', value)}
            className={`h-9 rounded-full border px-4 text-xs font-medium transition ${chosen ? 'border-brand bg-orange-50 text-brand' : 'border-[#E2E8F0] bg-white text-slate-600 hover:border-slate-300'}`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
