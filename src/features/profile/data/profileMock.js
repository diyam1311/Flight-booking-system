// DEMO DATA ONLY - delete this file (and the MOCK_PROFILE lines in services/profileService.js)
// when the real backend sends the profile. Same shape as a real profile (see services/profileService.js).
// Name, e-mail and mobile are NOT here: they come from the logged-in user.

export const MOCK_PROFILE = {
  verified: true,        // shows "Verified" under "Profile" in the sidebar
  dob: '1998-08-14',     // year-month-day
  govIdLast4: '4321',    // the backend must only ever send the LAST 4 digits, never the full number
  govIdVerified: true,
  homeCity: 'DEL',       // a city code from features/search/data/searchOptions.js
  savedPayments: [
    { id: 'pay-1', kind: 'card', label: 'HDFC Visa', detail: '···· 4242' },
    { id: 'pay-2', kind: 'upi', label: 'UPI ID', detail: 'kritika@upi' },
  ],
}
