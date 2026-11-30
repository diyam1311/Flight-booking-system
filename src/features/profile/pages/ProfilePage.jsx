import { Lock, Save } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import IdentityForm from '../components/IdentityForm'
import ProfileSummary from '../components/ProfileSummary'
import SavedPayments from '../components/SavedPayments'
import { useProfile } from '../hooks/useProfile'

// "Profile" page (Figma frame 1440 wide, card 863 wide, radius 12, padding 34).
// Opens from "My Account" / "Edit" of the profile menu: /profile. The Settings sidebar comes from SettingsLayout.
// All data comes from services/profileService.js (demo now, the real backend later).
export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const { profile, form, errors, status, setField, save } = useProfile(user, updateUser)

  const handleSubmit = (e) => {
    e.preventDefault()
    save()
  }

  const cardClass = 'flex min-w-0 flex-col gap-[30px] rounded-xl bg-white p-5 shadow-[0_0_2px_rgba(0,0,0,0.25)] sm:p-[34px]'
  if (!profile) return <div className={`${cardClass} min-h-[555px]`} aria-busy="true" /> // while the profile loads

  return (
    <form onSubmit={handleSubmit} noValidate className={cardClass}>
      <ProfileSummary profile={profile} />
      <IdentityForm form={form} errors={errors} profile={profile} onChange={setField} />
      <SavedPayments payments={form.savedPayments} onChange={(payments) => setField('savedPayments', payments)} />

      <div>
        <button
          type="submit"
          disabled={status === 'saving'}
          className="flex h-[45px] w-full items-center justify-center gap-2 rounded-xl bg-navy text-sm font-semibold text-white shadow-md transition hover:bg-navy/90 disabled:opacity-70"
        >
          <Save size={14} /> {status === 'saving' ? 'Saving...' : 'Save Profile Changes'}
        </button>

        <p role="status" className={`mt-3.5 flex items-center justify-center gap-1.5 text-xs ${status === 'failed' ? 'text-red-500' : status === 'saved' ? 'text-emerald-600' : 'text-slate-500'}`}>
          {status === 'saved' && 'Profile updated'}
          {status === 'failed' && 'Could not save your changes. Please try again.'}
          {(status === 'idle' || status === 'saving') && (<><Lock size={12} /> End-to-end encrypted &amp; synced</>)}
        </p>
      </div>
    </form>
  )
}
