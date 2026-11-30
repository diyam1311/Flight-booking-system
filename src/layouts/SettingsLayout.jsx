import { Outlet } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import ProfileSidebar from '@/features/profile/components/ProfileSidebar'
import { useActiveBookings } from '@/features/profile/hooks/useActiveBookings'

// Frame of every Settings page (Profile, Add Travellers, Preferences ...): the sidebar on the left (360 wide),
// the page on the right. Sits INSIDE MainLayout, so the Navbar and Footer are already there.
// To add a settings page: put its <Route> inside the SettingsLayout route in AppRoutes.jsx.
// Phones and tablets: the sidebar is on top, the page below it. From 1024px: side by side (gap 16).
export default function SettingsLayout() {
  const { user, logout } = useAuth()
  const activeBookings = useActiveBookings(user)

  return (
    <main className="px-4 pb-6 pt-5 md:px-6 xl:px-0">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 lg:flex-row lg:items-start">
        <ProfileSidebar user={user} activeBookings={activeBookings} onLogout={logout} />
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </main>
  )
}
