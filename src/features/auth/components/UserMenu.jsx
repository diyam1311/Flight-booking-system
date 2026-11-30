import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, CreditCard, Headset, LogOut, ShieldCheck, User, Wallet } from 'lucide-react'
import { useClickOutside } from '@/hooks/useClickOutside'
import { PATHS } from '@/config/paths'
import Avatar from './Avatar'
import { getFirstName } from '../utils/userName'

// The menu rows (Figma "Profile Dropdown"). `to` = the page it opens.
// to: null = that page is not built yet -> the row just closes the menu. Put the path in PATHS and here when the page exists.
const MENU_GROUPS = [
  [
    { label: 'My Account', icon: User, to: PATHS.profile },
    { label: 'My Transactions', icon: CreditCard, to: null }, // TODO: transactions page
    { label: 'Help & Support', icon: Headset, to: PATHS.help },
  ],
  [
    { label: 'KYC', icon: ShieldCheck, to: null, badge: 'Verified' }, // TODO: KYC page. BACKEND: show the badge from the real KYC status (user.kycVerified)
    { label: 'Wallet', icon: Wallet, to: null }, // TODO: wallet page
  ],
]

const ROW_CLASS = 'flex h-9 w-full items-center gap-2.5 rounded-xl px-2 text-left text-[13px] font-medium hover:bg-slate-50'

// One row of the menu: a link when it has a page, otherwise a plain button.
function MenuRow({ item, onPick }) {
  const { icon: Icon, label, to, badge } = item
  const content = (
    <>
      <Icon size={16} strokeWidth={1.75} className="shrink-0 text-slate-700" />
      <span className="flex-1 truncate text-slate-800">{label}</span>
      {badge && <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-medium leading-none text-emerald-600">{badge}</span>}
    </>
  )
  if (to) return <Link to={to} role="menuitem" onClick={onPick} className={ROW_CLASS}>{content}</Link>
  return <button type="button" role="menuitem" onClick={onPick} className={ROW_CLASS}>{content}</button>
}

// Logged-in state of the navbar: avatar + first name + arrow. Click opens the profile menu.
// Figma "Profile Dropdown": 268 wide, padding 16, radius 16, gap 12, rows 36 high.
export default function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const close = () => setOpen(false)
  useClickOutside(ref, close, open) // close the menu when you click anywhere outside it

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 text-base font-medium"
      >
        <Avatar user={user} size={40} />
        <span className="max-w-[24vw] truncate">{getFirstName(user)}</span>
        <ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-3 flex w-[268px] max-w-[calc(100vw-2rem)] flex-col gap-3 rounded-2xl border-[0.5px] border-[#E0E0E0] bg-white p-4 shadow-[0_4px_16px_rgba(68,68,68,0.08)]"
        >
          {/* who is logged in + "Edit" opens the profile page */}
          <div className="flex h-[45px] items-center gap-3">
            <Avatar user={user} size={44} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-[18px] text-slate-600">{user.name || getFirstName(user)}</p>
              {/* BACKEND: user.mobile comes from the login / register response */}
              <p className="truncate text-[11px] leading-[14px] text-slate-400">{user.mobile || user.email}</p>
            </div>
            <Link to={PATHS.profile} onClick={close} className="text-xs font-medium hover:text-brand">Edit</Link>
          </div>

          {MENU_GROUPS.map((group, i) => (
            <div key={i} className="flex flex-col gap-3">
              <hr className="border-[#F1F5F9]" />
              {group.map((item) => <MenuRow key={item.label} item={item} onPick={close} />)}
            </div>
          ))}

          <hr className="border-[#F1F5F9]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => { close(); onLogout() }}
            className={`${ROW_CLASS} text-red-400`}
          >
            <LogOut size={16} strokeWidth={1.75} className="shrink-0" />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  )
}
