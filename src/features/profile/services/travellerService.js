import { addSavedTraveller, deleteSavedTraveller, getSavedTravellers } from '@/features/booking/services/bookingService'

/**
 * MOCK BACKEND – DEMO ONLY.
 * The saved passengers are the SAME list the booking page offers ("Saved travellers"),
 * so a passenger added here can be picked there. The list itself lives in bookingService.js.
 * When your API is ready replace these functions with fetch()/axios calls (suggested endpoints are in the comments).
 *
 * A traveller looks like:
 *   { id, title, first, last, gender, dob: '1994-08-14', nationality, email, mobile,
 *     docType: 'Passport', docNumber: 'U123456' }
 *   BACKEND: send only the LAST characters of docNumber to the browser if you can (it is sensitive).
 */
const DEFAULT_KEY_PREFIX = 'mobiyantra_default_traveller_v1_'
const defaultKey = (user) => DEFAULT_KEY_PREFIX + (user.id ?? user.email)

// -> { travellers: [...], defaultId }   (defaultId = the passenger with the filled radio button, or null)
// BACKEND: GET /v1/users/me/travellers
export async function getTravellers(user) {
  const travellers = await getSavedTravellers(user)
  return { travellers, defaultId: localStorage.getItem(defaultKey(user)) }
}

// "Save Passenger" in the popup -> the updated list. Throws Error('duplicate') for a passenger that is already saved.
// BACKEND: POST /v1/users/me/travellers
export const addTraveller = (user, traveller) => addSavedTraveller(user, traveller)

// The red bin button -> the updated list.
// BACKEND: DELETE /v1/users/me/travellers/:id
export async function removeTraveller(user, id) {
  const travellers = await deleteSavedTraveller(user, id)
  if (localStorage.getItem(defaultKey(user)) === id) localStorage.removeItem(defaultKey(user))
  return travellers
}

// The radio button: the passenger that is chosen first when you book.
// BACKEND: PUT /v1/users/me/default-traveller  { id }
export async function setDefaultTraveller(user, id) {
  localStorage.setItem(defaultKey(user), id)
}
