import { useState } from 'react'
import { Armchair, Bell, Check, UtensilsCrossed } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import AlertPreferences from '../components/AlertPreferences'
import MealPreferences from '../components/MealPreferences'
import PreferenceCard from '../components/PreferenceCard'
import TravelPreferences from '../components/TravelPreferences'
import { usePreferences } from '../hooks/usePreferences'

// "My Preference" page: /profile/preferences. The Settings sidebar comes from SettingsLayout.
// Save Preferences only works when something changed; Cancel puts back what was saved.
// All data comes from services/preferenceService.js (demo now, the real backend later).
export default function PreferencesPage() {
  const { user } = useAuth()
  const { form, dirty, status, set, save, cancel } = usePreferences(user)
  const [open, setOpen] = useState({ travel: false, meal: false }) // which cards are opened
  const toggle = (name) => setOpen((current) => ({ ...current, [name]: !current[name] }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (dirty) save()
  }

  return (
    <div className="lg:ml-10 lg:max-w-[822px]">
      <header>
        <h1 className="text-[22px] font-bold leading-7 text-slate-900">My Preference</h1>
        <p className="text-[11px] leading-4 text-slate-500">Choose your preferred cabin, seat, meals and more</p>
      </header>

      {form === null ? (
        <div className="mt-6 min-h-[300px]" aria-busy="true" /> // while the preferences load
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <PreferenceCard id="travel" icon={Armchair} title="Travel Preferences" subtitle="Set your preferred cabin class, flight, airline preferences" expandable open={open.travel} onToggle={() => toggle('travel')}>
            <TravelPreferences form={form} onChange={set} />
          </PreferenceCard>

          <PreferenceCard id="meal" icon={UtensilsCrossed} title="Meal Preferences" subtitle="Choose your preferred meal type" expandable open={open.meal} onToggle={() => toggle('meal')}>
            <MealPreferences form={form} onChange={set} />
          </PreferenceCard>

          <div>
            <PreferenceCard id="alerts" icon={Bell} title="Flight Status Alerts" subtitle="Get real-time updates about your flights and any changes">
              <AlertPreferences form={form} onChange={set} />
            </PreferenceCard>
            <p role="status" className={`mt-1.5 text-xs ${status === 'saved' ? 'text-emerald-600' : status === 'failed' ? 'text-red-500' : 'text-slate-500'}`}>
              {status === 'saved' && 'Your preferences were saved.'}
              {status === 'failed' && 'Could not save your preferences. Please try again.'}
              {(status === 'idle' || status === 'saving') && 'Your preferences will be applied automatically when available.'}
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={cancel} className="h-11 rounded-xl border border-[#E2E8F0] bg-white/60 px-5 text-xs font-medium text-slate-600 hover:bg-white">Cancel</button>
            <button
              type="submit"
              disabled={!dirty || status === 'saving'}
              className="flex h-11 w-[183px] items-center justify-center gap-2 rounded-xl bg-navy px-6 text-xs font-semibold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check size={14} aria-hidden="true" /> {status === 'saving' ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
