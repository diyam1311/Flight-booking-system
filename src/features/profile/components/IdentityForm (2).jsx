import { useRef, useState } from 'react'
import { Calendar, Check, PlaneTakeoff } from 'lucide-react'
import { useClickOutside } from '@/hooks/useClickOutside'
import { toISO } from '@/utils/dates'
import DobCalendar from '@/features/booking/components/DobCalendar'
import { formatDob } from '@/features/booking/utils/format'
import { cities, findCity } from '@/features/search/data/searchOptions'
import ProfileField, { FIELD_BOX_CLASS, fieldBorder } from './ProfileField'
import { maskGovId } from '../utils/profileRules'

// "IDENTITY & TRAVEL TELEMETRY": full name, date of birth, government ID, home city.
//   profile : the saved profile (the name comes from it and cannot be changed here)
//   form : { dob, homeCity, govId } being edited      errors : { govId: 'message' }      onChange(name, value)
export default function IdentityForm({ form, errors, profile, onChange }) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const calendarRef = useRef(null)
  useClickOutside(calendarRef, () => setCalendarOpen(false), calendarOpen)

  const city = findCity(form.homeCity)
  const startDate = form.dob || toISO(new Date(new Date().getFullYear() - 30, 0, 1)) // where the calendar opens

  // Govt ID: the box shows "···· ···· 4321". Clicking it clears the dots so a new ID can be typed;
  // leaving it empty puts the dots back.
  const maskedId = maskGovId(profile.govIdLast4)
  const idChanged = form.govId !== maskedId

  return (
    <section aria-labelledby="identity-title" className="pt-5">
      <h2 id="identity-title" className="mb-3 text-xs font-semibold uppercase leading-4 tracking-wider text-slate-600">Identity &amp; Travel Telemetry</h2>

      <div className="grid gap-x-3 gap-y-2 sm:grid-cols-2">
        {/* Read only: always the name the account was registered with. */}
        <ProfileField id="profile-name" label="Full name">
          <div className={`${FIELD_BOX_CLASS} ${fieldBorder()}`}>
            <input id="profile-name" value={profile.fullName} readOnly className="min-w-0 flex-1 bg-transparent outline-none" />
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-700 text-white"><Check size={10} strokeWidth={3} /></span>
          </div>
        </ProfileField>

        <ProfileField id="profile-dob" label="Date of birth" error={errors.dob}>
          <div ref={calendarRef} className="relative" onKeyDown={(e) => e.key === 'Escape' && setCalendarOpen(false)}>
            <button
              id="profile-dob"
              type="button"
              onClick={() => setCalendarOpen(!calendarOpen)}
              aria-haspopup="dialog"
              aria-expanded={calendarOpen}
              className={`${FIELD_BOX_CLASS} text-left ${calendarOpen ? 'border-brand' : fieldBorder(errors.dob)}`}
            >
              <span className={form.dob ? '' : 'text-slate-400'}>{form.dob ? formatDob(form.dob) : 'Select date'}</span>
              <Calendar size={16} className="shrink-0 text-slate-500" />
            </button>
            {calendarOpen && (
              <div role="dialog" aria-label="Choose date of birth" className="absolute left-0 top-full z-20 mt-2 rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_20px_-5px_rgba(0,0,0,0.12)]">
                <DobCalendar value={form.dob} startDate={startDate} onPick={(iso) => { onChange('dob', iso); setCalendarOpen(false) }} />
              </div>
            )}
          </div>
        </ProfileField>

        {/* Can be changed. BACKEND: a new ID must be verified again (see saveProfile in profileService.js). */}
        <ProfileField id="profile-govt-id" label="Govt ID" error={errors.govId}>
          <div className={`${FIELD_BOX_CLASS} ${fieldBorder(errors.govId)}`}>
            <input
              id="profile-govt-id"
              value={form.govId}
              onChange={(e) => onChange('govId', e.target.value)}
              onFocus={() => !idChanged && onChange('govId', '')}
              onBlur={() => form.govId.trim() === '' && onChange('govId', maskedId)}
              placeholder="Enter ID number"
              maxLength={20}
              autoComplete="off"
              aria-invalid={Boolean(errors.govId)}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-400"
            />
            {profile.govIdVerified && !idChanged
              ? <span className="rounded-full bg-green-200 px-2.5 py-0.5 text-[10px] font-semibold text-green-800">Verified</span>
              : <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">Not verified</span>}
          </div>
        </ProfileField>

        {/* A real <select> sits invisibly on top, so clicking the box opens the city list (same trick as the search form). */}
        <ProfileField id="profile-city" label="Home city">
          <div className={`${FIELD_BOX_CLASS} ${fieldBorder()}`}>
            <span className="truncate">{city.city} ({city.code}), IN</span>
            <PlaneTakeoff size={16} className="shrink-0 text-slate-700" />
            <select
              id="profile-city"
              value={form.homeCity}
              onChange={(e) => onChange('homeCity', e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              {cities.map((c) => <option key={c.code} value={c.code}>{c.city} ({c.code})</option>)}
            </select>
          </div>
        </ProfileField>
      </div>
    </section>
  )
}
