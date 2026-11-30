import { getBookings } from '@/features/ticket/services/ticketService'
import { MOCK_PROFILE } from '../data/profileMock'

/**
 * MOCK BACKEND – DEMO ONLY.
 * Demo profile edits live in memory for the current app session until profile APIs are available.
 * When your real API is ready, replace the bodies of these 3 functions with fetch()/axios calls
 * (suggested: GET /v1/users/me, PATCH /v1/users/me, GET /v1/users/me/bookings/active-count).
 * Keep the same return shapes and no page needs to change.
 *
 * A profile looks like:
 *   { fullName, email, mobile, avatar,            // from the account; avatar = image URL or ''
 *     verified, dob: '1998-08-14', homeCity: 'DEL',
 *     govIdLast4: '4321', govIdVerified,           // NEVER send the full government ID to the browser
 *     savedPayments: [{ id, kind: 'card' | 'upi', label: 'HDFC Visa', detail: '···· 4242' }] }
 */
const KEY_PREFIX = 'mobiyantra_profile_v1_'
const profilesByUser = new Map()

const storageKey = (user) => KEY_PREFIX + (user.id ?? user.email)

function readSaved(user) {
  return { ...(profilesByUser.get(storageKey(user)) ?? {}) }
}

// -> the profile of the logged-in user
export async function getProfile(user) {
  const { fullName, dob, homeCity, govIdLast4, govIdVerified, savedPayments } = readSaved(user)
  return {
    ...MOCK_PROFILE,
    ...(dob && { dob }),
    ...(homeCity && { homeCity }),
    ...(govIdLast4 && { govIdLast4, govIdVerified }),
    ...(savedPayments && { savedPayments }),
    fullName: fullName || user.name,
    email: user.email,
    mobile: user.mobile ?? '',
    avatar: user.avatar ?? '',
  }
}

// "Save Profile Changes" button.  changes = { dob, homeCity, govId }  -> the updated profile
//   govId is only filled when the user typed a NEW ID (undefined = keep the old one).
// BACKEND: send the new ID to the server over HTTPS and keep only the last 4 characters in the browser.
//          A changed ID must be verified again, so it comes back with govIdVerified: false.
export async function saveProfile(user, { fullName, dob, homeCity, savedPayments, govId }) {
  const saved = { ...readSaved(user), fullName: fullName.trim(), dob, homeCity, savedPayments }
  if (govId) {
    saved.govIdLast4 = govId.replace(/[^A-Za-z0-9]/g, '').slice(-4).toUpperCase()
    saved.govIdVerified = false
  }
  profilesByUser.set(storageKey(user), saved)
  return getProfile(user)
}

// -> how many bookings are still to fly (the green "2 Active" badge of "My Bookings" in the sidebar)
// Same rule as the status of the Recents list: a booking with a status is active unless it is "Completed",
// otherwise it is active until the flight has left.
export async function getActiveBookingCount(user) {
  const bookings = await getBookings(user)
  const isActive = ({ status, search, flight }) =>
    status ? status !== 'Completed' : new Date(`${search.depart}T${flight.depTime}:00`) > new Date()
  return bookings.filter(isActive).length
}
