import { Check } from 'lucide-react'
import Avatar from '@/features/auth/components/Avatar'
import { formatMobile } from '../utils/profileRules'

// Top of the Profile card (Figma "Top Bar: Avatar & Identifiers"): round photo with the blue tick, name, e-mail + mobile.
export default function ProfileSummary({ profile }) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0">
        <Avatar user={{ name: profile.fullName, avatar: profile.avatar }} size={60} />
        {profile.verified && (
          <span className="absolute -bottom-0.5 -right-0.5 grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-white bg-sky-500 text-white" aria-label="Verified">
            <Check size={10} strokeWidth={3} />
          </span>
        )}
      </div>
      <div className="min-w-0">
        <h1 className="truncate text-lg font-bold leading-6 text-slate-900">{profile.fullName}</h1>
        <p className="truncate text-[13px] leading-[18px] text-slate-500">
          {profile.email}{profile.mobile && ` · ${formatMobile(profile.mobile)}`}
        </p>
      </div>
    </div>
  )
}
