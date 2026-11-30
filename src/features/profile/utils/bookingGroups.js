// Sorts the bookings into the 3 cards of the "My Bookings" page.

const DAY = 24 * 60 * 60 * 1000
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// 'Confirmed' (flies within 7 days), 'Upcoming' (later) or 'Completed' (already flown).
// Same rule as the Recents list of the Manage Booking page. BACKEND: if the API sends booking.status, that wins.
export function bookingStatus({ search, flight, status }) {
  if (status) return status
  const departsIn = new Date(`${search.depart}T${flight.depTime}:00`) - new Date()
  if (departsIn < 0) return 'Completed'
  return departsIn <= 7 * DAY ? 'Confirmed' : 'Upcoming'
}

// bookings -> { active: [...], upcoming: [...], history: [...] }  (keeps the order it got them in)
export function groupBookings(bookings) {
  const groups = { active: [], upcoming: [], history: [] }
  bookings.forEach((booking) => {
    const status = bookingStatus(booking)
    if (status === 'Confirmed') groups.active.push(booking)
    else if (status === 'Upcoming') groups.upcoming.push(booking)
    else groups.history.push(booking)
  })
  return groups
}

// "2026-09-12" -> "12 Sep 2026"
export function shortDate(iso) {
  const [year, month, day] = iso.split('-')
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`
}
