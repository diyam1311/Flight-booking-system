import { Link, useNavigate } from 'react-router-dom'
import { History, Plane, PlaneTakeoff } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PATHS, bookingDetailsPath } from '@/config/paths'
import BookingCard from '../components/BookingCard'
import TripHistoryRow from '../components/TripHistoryRow'
import { useMyBookings } from '../hooks/useMyBookings'

// Shown inside a card that has no bookings.
function EmptyNote({ children }) {
  return <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">{children}</p>
}

// "My Bookings" page: /profile/bookings. The Settings sidebar comes from SettingsLayout.
// 3 cards: Active Bookings (flies within 7 days), Upcoming Trips (later), Trip History (already flown).
export default function BookingsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { groups, loading } = useMyBookings(user)

  // "View / Manage" and the history rows open the My Booking page of that booking
  const openBooking = (booking) => navigate(bookingDetailsPath(booking.id))

  return (
    <div className="lg:ml-10 lg:max-w-[823px]">
      <header className="border-b-2 border-[#F1F5F9] pb-3">
        <h1 className="text-lg font-bold leading-7 text-slate-900">My Bookings</h1>
        <p className="text-[11px] leading-4 text-slate-400">View and manage all your flight bookings</p>
      </header>

      {loading ? (
        <div className="mt-2.5 min-h-[240px]" aria-busy="true" /> // while the bookings load
      ) : (
        <div className="mt-2.5 flex flex-col gap-[30px]">
          <BookingSection icon={Plane} iconClassName="text-green-500" title="Active Bookings">
            {groups.active.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {groups.active.map((booking) => <BookingCard key={booking.id} booking={booking} status="Confirmed" onOpen={openBooking} />)}
              </ul>
            ) : (
              <EmptyNote>
                No active bookings right now. <Link to={PATHS.home} className="font-semibold text-navy hover:underline">Search flights</Link>
              </EmptyNote>
            )}
          </BookingSection>

          <BookingSection icon={PlaneTakeoff} iconClassName="text-sky-600" title="Upcoming Trips">
            {groups.upcoming.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {groups.upcoming.map((booking) => <BookingCard key={booking.id} booking={booking} status="Upcoming" onOpen={openBooking} />)}
              </ul>
            ) : (
              <EmptyNote>No upcoming trips.</EmptyNote>
            )}
          </BookingSection>

          <BookingSection icon={History} iconClassName="text-slate-900" title="Trip History">
            {groups.history.length > 0 ? (
              <ul className="divide-y divide-[#F1F5F9] overflow-hidden rounded-2xl border border-[#F1F5F9]">
                {groups.history.map((booking) => <TripHistoryRow key={booking.id} booking={booking} onOpen={openBooking} />)}
              </ul>
            ) : (
              <EmptyNote>Your finished trips will show up here.</EmptyNote>
            )}
          </BookingSection>
        </div>
      )}
    </div>
  )
}

// A white card with a small icon + title on top (Figma: radius 15, padding 15). The bookings go inside as children.
function BookingSection({ icon: Icon, iconClassName, title, children }) {
  return (
    <section aria-label={title} className="rounded-[15px] bg-white p-[15px] shadow-[0_0_2px_rgba(0,0,0,0.25)]">
      <h2 className="flex h-6 items-center gap-1.5 text-[11px] font-bold text-slate-900">
        <Icon size={12} className={iconClassName} aria-hidden="true" />
        {title}
      </h2>
      <div className="mt-[7px] pb-3">{children}</div>
    </section>
  )
}
