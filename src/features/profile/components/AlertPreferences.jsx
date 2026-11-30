// The on / off switches of "Flight Status Alerts".
// ALERTS: name = the field of the form, label + text = what the user reads.
const ALERTS = [
  { name: 'emailAlerts', label: 'Email Alerts', text: 'Receive updates on flight status, gate changes and more' },
  { name: 'smsAlerts', label: 'SMS Alerts', text: 'Receive updates on flight status, gate changes and more' },
]

// A small on / off switch (Figma: 36 x 18). Grey = off, blue = on.
function Toggle({ checked, label, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[18px] w-9 shrink-0 rounded-full transition-colors ${checked ? 'bg-navy' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow transition-all ${checked ? 'left-5' : 'left-0.5'}`} />
    </button>
  )
}

// Inside the "Flight Status Alerts" card: two switches side by side (Figma padding: 16 / 27 / 19 / 22).
//   form = the choices, onChange(name, value)
export default function AlertPreferences({ form, onChange }) {
  return (
    <div className="grid gap-4 pb-[19px] pl-[22px] pr-[27px] pt-4 sm:grid-cols-2">
      {ALERTS.map(({ name, label, text }) => (
        <div key={name} className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold leading-4 text-slate-900">{label}</p>
            <p className="text-[11px] leading-4 text-slate-500">{text}</p>
          </div>
          <Toggle checked={form[name]} label={label} onChange={(value) => onChange(name, value)} />
        </div>
      ))}
    </div>
  )
}
