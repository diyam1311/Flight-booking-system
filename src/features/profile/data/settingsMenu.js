import { CalendarCheck, SlidersHorizontal, UserPlus, UserRound } from 'lucide-react'
import { PATHS } from '@/config/paths'

// The 4 rows of the Settings sidebar (Figma "Aside - Master Component").
// path: null = the page is not built yet (the row is shown, but does not open anything).
// When a new Figma frame arrives: add its path in config/paths.js, set it here, add one <Route> in AppRoutes.jsx.
export const SETTINGS_MENU = [
  { key: 'profile', label: 'Profile', hint: 'Verified', icon: UserRound, path: PATHS.profile }, // BACKEND: hint = "Verified" only when the profile is verified
  { key: 'travellers', label: 'Add Travellers', hint: 'Companions & family', icon: UserPlus, path: PATHS.profileTravellers },
  { key: 'bookings', label: 'My Bookings', hint: 'Upcoming & history', icon: CalendarCheck, path: PATHS.profileBookings },
  { key: 'preferences', label: 'Preferences', hint: 'Cabin, seat, meal & currency', icon: SlidersHorizontal, path: PATHS.profilePreferences },
]
