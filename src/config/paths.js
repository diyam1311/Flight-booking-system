// Every page URL in one place. Use PATHS.login instead of typing "/login" by hand.
export const PATHS = {
  home: '/',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password', // "Forgot Password?" link of the login page
  resetPassword: '/reset-password', // opened from the link in the reset e-mail: /reset-password?token=...
  searching: '/searching',          // "Searching Flights..." loading page
  searchResults: '/search-results', // list of flights
  travellerDetails: '/traveller-details', // step 2 of booking: passenger details
  payment: '/payment',            // step 3 of booking: payment
  manageBooking: '/manage-booking', // "Manage Booking" tab of the homepage: find / open your bookings
  bookingDetails: '/manage-booking/:bookingId', // "My Booking": everything about one booking; use bookingDetailsPath(id)
  help: '/help',                  // "Support" link of the navbar: Help & Support page
  eTicket: '/e-ticket/:bookingId', // the e-ticket after payment; use eTicketPath(id) to open it
  cancelBooking: '/cancel/:bookingId', // "Cancel Booking" of one booking; use cancelPath(id)
  reschedule: '/reschedule/:bookingId', // "Reschedule / Change Flight" of one booking; use reschedulePath(id)
  flightStatus: '/flight-status',    // "View Flight Status": ?flight=6E572&date=2026-12-12 (opened from the homepage tab and the navbar "Flights" link)
  profile: '/profile',            // "My Account" of the profile menu: Settings sidebar + Profile page
  // Pages of the Settings sidebar (they share SettingsLayout). A new one: add its path here, then one <Route> in AppRoutes.jsx:
  profileTravellers: '/profile/travellers',       // "Add Travellers": saved passengers list + "Add Passenger" popup
  profileBookings: '/profile/bookings',           // "My Bookings": active bookings, upcoming trips and trip history
  profilePreferences: '/profile/preferences',     // "Preferences": cabin, seat, airline, meal and alert settings
}

// eTicketPath('ID-3486') -> "/e-ticket/ID-3486"
export const eTicketPath = (bookingId) => `/e-ticket/${bookingId}`

// bookingDetailsPath('ID-3486') -> "/manage-booking/ID-3486"
export const bookingDetailsPath = (bookingId) => `/manage-booking/${bookingId}`

// cancelPath('ID-3486') -> "/cancel/ID-3486"
export const cancelPath = (bookingId) => `/cancel/${bookingId}`

// reschedulePath('ID-3486') -> "/reschedule/ID-3486"
export const reschedulePath = (bookingId) => `/reschedule/${bookingId}`

export const helpSupport=()=> `/help`
