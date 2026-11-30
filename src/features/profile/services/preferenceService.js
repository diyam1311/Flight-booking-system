import { DEFAULT_PREFERENCES } from '../data/preferenceOptions'

/**
 * MOCK BACKEND – DEMO ONLY.
 * The preferences are kept in the browser (localStorage), one entry per logged-in user.
 * When your real API is ready, replace the bodies of these 2 functions with fetch()/axios calls
 * (suggested: GET /v1/users/me/preferences, PUT /v1/users/me/preferences). Keep the same return shape.
 *
 * Preferences look like (see DEFAULT_PREFERENCES):
 *   { cabin: 'Economy', seat: 'Window' | '', airline: 'IndiGo' | '', meal: 'Vegetarian' | '',
 *     emailAlerts: true, smsAlerts: false }
 *
 * "Applied automatically when available": later, read them with getPreferences() on the search and
 * traveller pages to pre-select the cabin, seat and meal. BACKEND: send the alerts from the server (e-mail / SMS).
 */
const KEY_PREFIX = 'mobiyantra_preferences_v1_'

const storageKey = (user) => KEY_PREFIX + (user.id ?? user.email)

// -> the saved preferences (the defaults for a new user)
export async function getPreferences(user) {
  try {
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(localStorage.getItem(storageKey(user))) }
  } catch {
    return { ...DEFAULT_PREFERENCES }
  }
}

// "Save Preferences" button -> the saved preferences
export async function savePreferences(user, preferences) {
  localStorage.setItem(storageKey(user), JSON.stringify(preferences))
  return getPreferences(user)
}
