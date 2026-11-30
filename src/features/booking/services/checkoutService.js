const defaultBackend = import.meta.env.DEV ? '/api' : 'https://travel-booking-backend-8bzz.onrender.com/api'
const backend = (import.meta.env.VITE_API_BASE_URL || defaultBackend).replace(/\/$/, '')

export class CheckoutSignInRequired extends Error {}

async function checkoutRequest(path, method, accessToken, body) {
  if (!accessToken) throw new CheckoutSignInRequired()
  if (!body.offerId) throw new Error('Please select a flight offer again.')
  const response = await fetch(`${backend}/v1/checkout/${path}`, {
    method,
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (response.status === 401) throw new CheckoutSignInRequired()
  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.error?.message || error?.message || 'Could not complete checkout. Please try again.')
  }
}

const countries = { Indian: 'IN', American: 'US', Australian: 'AU', Bangladeshi: 'BD', British: 'GB', Canadian: 'CA', French: 'FR', German: 'DE', Nepalese: 'NP', Singaporean: 'SG', 'Sri Lankan': 'LK', Emirati: 'AE' }

export async function getCheckoutPassengerDetails({ offerId, accessToken, signal }) {
  const query = new URLSearchParams({ offerId })
  const response = await fetch(`${backend}/v1/checkout/passenger-details?${query}`, {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' },
    cache: 'no-store',
    signal,
  })
  if (response.status === 401) throw new CheckoutSignInRequired()
  if (response.status === 404 || response.status === 204) return null
  const payload = await response.json()
  if (!response.ok) throw new Error(payload?.error?.message || payload?.message || 'Could not load passenger details.')
  const details = payload?.data ?? payload
  if (!details?.passenger) return null
  return {
    passengers: [details.passenger, ...(details.additionalPassengers ?? [])].map((p) => ({
      first: p.firstName ?? '', last: p.lastName ?? '', middle: p.middleName ?? '', dob: p.dateOfBirth ?? '',
      title: p.title ?? '', gender: p.gender ? p.gender[0].toUpperCase() + p.gender.slice(1).toLowerCase() : '',
      nationality: Object.keys(countries).find((name) => countries[name] === p.nationality) ?? 'Other',
    })),
    contact: { email: details.contact?.email ?? '', mobile: details.contact?.mobileNumber ?? '' },
  }
}

export function saveCheckoutPassengerDetails({ offerId, passengers, contact, accessToken }) {
  const [passenger, ...additionalPassengers] = passengers.map((p) => ({
    firstName: p.first.trim(), lastName: p.last.trim(), dateOfBirth: p.dob,
    gender: p.gender.toLowerCase(), nationality: countries[p.nationality] ?? p.nationality,
  }))
  const digits = contact.mobile.replace(/\D/g, '')
  const mobileNumber = !contact.mobile.trim().startsWith('+') && digits.length === 10 ? `+91${digits}` : `+${digits}`
  return checkoutRequest('passenger-details', 'PUT', accessToken, {
    offerId, passenger, additionalPassengers, contact: { email: contact.email.trim(), mobileNumber },
  })
}

export function reviewCheckout({ offerId, amount, accessToken }) {
  return checkoutRequest('review', 'POST', accessToken, { offerId, displayedFare: { amount, currency: 'INR' } })
}
