import { NavLink } from 'react-router-dom'
import { ChevronRight, CircleHelp, ExternalLink, LogOut, Settings } from 'lucide-react'
import Avatar from '@/features/auth/components/Avatar'
import { PATHS } from '@/config/paths'
import { SETTINGS_MENU } from '../data/settingsMenu'

const ROW_CLASS = 'flex w-full items-center gap-3.5 rounded-xl border px-[15px] py-2 text-left'

// One row of the sidebar: icon tile, title, small hint, optional green badge, arrow.
// Orange when its page is open. A row without a path (page not built yet) is a plain button.
function MenuRow({ item, badge }) {
  const { label, hint, icon: Icon, path } = item

  const content = (active) => (
    <>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${active ? 'bg-brand text-white' : 'bg-slate-100 text-slate-500'}`}>
        <Icon size={16} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm leading-[18px] ${active ? 'font-semibold text-slate-800' : 'font-medium text-slate-600'}`}>{label}</span>
        <span className={`block truncate text-[11px] leading-[15px] ${active ? 'text-brand' : 'text-slate-400'}`}>{hint}</span>
      </span>
      {badge && <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600">{badge}</span>}
      <ChevronRight size={16} className={active ? 'text-brand' : 'text-slate-300'} />
    </>
  )

  if (!path) return <button type="button" className={`${ROW_CLASS} border-transparent hover:bg-slate-50`}>{content(false)}</button>
  return (
    <NavLink to={path} end={path === PATHS.profile} className={({ isActive }) => `${ROW_CLASS} ${isActive ? 'border-orange-200 bg-orange-50/50' : 'border-transparent hover:bg-slate-50'}`}>
      {({ isActive }) => content(isActive)}
    </NavLink>
  )
}

// "Settings" sidebar (Figma: 360 wide, min height 820, radius 12). It stays the same on every settings page.
//   user : the logged-in user          activeBookings : number for the green badge (0 = no badge)
export default function ProfileSidebar({ user, activeBookings, onLogout }) {
  return (
    <aside className="flex w-full shrink-0 flex-col rounded-xl border border-[#F1F5F9] bg-white shadow-[0_0_2px_rgba(0,0,0,0.1)] lg:min-h-[820px] lg:w-[360px]">
      <div className="flex items-center gap-6 px-12 pt-7">
        <Settings size={16} className="text-slate-700" />
        <h2 className="text-lg font-semibold leading-7 text-slate-800">Settings</h2>
      </div>

      {/* who is logged in */}
      <div className="mt-12 px-[26px]">
        <div className="flex items-center gap-3 rounded-xl border border-[#F1F5F9] bg-slate-50 p-3">
          <div className="relative shrink-0">
            <Avatar user={user} size={48} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" aria-label="Online" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-[18px] text-slate-900">{user.name || 'User'}</p>
            <p className="truncate text-xs leading-4 text-slate-400">{user.email}</p>
          </div>
        </div>
      </div>
      <hr className="mx-[26px] mt-5 border-[#F1F5F9]" />

      <nav aria-label="Settings" className="mt-3 flex flex-col gap-1 px-4">
        {SETTINGS_MENU.map((item) => (
          <MenuRow key={item.key} item={item} badge={item.key === 'bookings' && activeBookings > 0 ? `${activeBookings} Active` : null} />
        ))}
      </nav>

      {/* bottom: Help & Support, Log Out */}
      <div className="mt-auto border-t border-[#F1F5F9] px-4 pb-6 pt-3">
        <NavLink to={PATHS.help} className={`${ROW_CLASS} border-transparent hover:bg-slate-50`}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500"><CircleHelp size={16} /></span>
          <span className="flex-1 text-sm font-medium text-slate-600">Help &amp; Support</span>
          <ExternalLink size={14} className="text-slate-300" />
        </NavLink>
        <button type="button" onClick={onLogout} className={`${ROW_CLASS} border-transparent hover:bg-rose-50/60`}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-500"><LogOut size={16} /></span>
          <span className="flex-1 text-sm font-semibold text-rose-600">Log Out</span>
        </button>
      </div>
    </aside>
  )
}
