// Choices of the "My Preference" page. '' = "No preference".

export const CABIN_OPTIONS = ['Economy', 'Premium Economy', 'Business', 'First']
export const SEAT_OPTIONS = [{ value: '', label: 'No preference' }, 'Window', 'Aisle', 'Middle']
export const AIRLINE_OPTIONS = [{ value: '', label: 'No preference' }, 'IndiGo', 'Air India', 'Air India Express', 'SpiceJet', 'Akasa Air']
export const MEAL_OPTIONS = [{ value: '', label: 'No preference' }, 'Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'Diabetic']

// What a user has before saving anything. The keys are the fields of the form.
export const DEFAULT_PREFERENCES = {
  cabin: 'Economy',
  seat: '',
  airline: '',
  meal: '',
  emailAlerts: false, // flight status alerts by e-mail
  smsAlerts: false,   // flight status alerts by SMS
}
