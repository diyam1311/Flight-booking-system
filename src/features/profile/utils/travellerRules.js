import { isEmail, isMobile } from '@/utils/validators'
import { todayISO } from '@/utils/dates'
import { ageOn } from '@/features/booking/utils/travellerRules'
import { DOCUMENT_TYPES } from '../data/travellerOptions'

// An empty "Add Passenger" form.
export const EMPTY_TRAVELLER = {
  first: '', last: '', dob: '', gender: '', nationality: '',
  docType: '', docNumber: '', mobile: '', email: '',
}

const NAME_PATTERN = /^[A-Za-z][A-Za-z\s.'-]*$/
const cleanDoc = (value) => value.replace(/[\s-]/g, '')

// Checks the form before saving. -> { first: 'message', ... } (empty object = all fine)
export function validateTraveller(form) {
  const errors = {}
  if (!NAME_PATTERN.test(form.first.trim())) errors.first = 'Enter the first name (letters only)'
  if (!NAME_PATTERN.test(form.last.trim())) errors.last = 'Enter the last name (letters only)'

  if (!form.dob) errors.dob = 'Select the date of birth'
  else if (form.dob > todayISO() || form.dob < '1900-01-01') errors.dob = 'Enter a valid date of birth'

  if (!form.gender) errors.gender = 'Select the gender'
  if (!form.nationality) errors.nationality = 'Select the nationality'
  if (!form.docType) errors.docType = 'Select a document type'

  // Aadhaar has exactly 12 digits, other documents 6 to 20 letters or digits.
  const doc = cleanDoc(form.docNumber)
  if (form.docType === 'Aadhaar Card' ? !/^\d{12}$/.test(doc) : !/^[A-Za-z0-9]{6,20}$/.test(doc)) {
    errors.docNumber = form.docType === 'Aadhaar Card' ? 'Aadhaar has 12 digits' : 'Enter a valid document number'
  }

  if (!isMobile(form.mobile)) errors.mobile = 'Enter a valid mobile number'
  if (!isEmail(form.email)) errors.email = 'Enter a valid email address'
  return errors
}

export const ageToday = (dob) => ageOn(dob, todayISO())

// 'adult' (12+), 'child' (2 to 11) or 'infant' (under 2): the small badge next to the name.
export function travellerKind(dob) {
  const age = ageToday(dob)
  if (age >= 12) return 'adult'
  return age >= 2 ? 'child' : 'infant'
}

// The booking page asks for a title, so we fill it in from gender and age ('' = the user picks it there).
function titleFor(gender, kind) {
  if (kind === 'adult') return gender === 'Male' ? 'Mr' : gender === 'Female' ? 'Ms' : ''
  return gender === 'Male' ? 'Master' : gender === 'Female' ? 'Miss' : ''
}

// The form -> the object that is saved (same shape the booking page uses, plus the document).
export function buildTraveller(form) {
  return {
    title: titleFor(form.gender, travellerKind(form.dob)),
    first: form.first.trim(),
    middle: '',
    last: form.last.trim(),
    gender: form.gender,
    dob: form.dob,
    nationality: form.nationality,
    email: form.email.trim(),
    mobile: form.mobile.trim(),
    docType: form.docType,
    docNumber: cleanDoc(form.docNumber).toUpperCase(),
  }
}

// "Female · 22 · Pass no. U123456"
export function travellerSubtitle({ gender, dob, docType, docNumber }) {
  const short = DOCUMENT_TYPES.find((doc) => doc.value === docType)?.short ?? 'ID no.'
  return [gender, dob && String(ageToday(dob)).padStart(2, '0'), docNumber && `${short} ${docNumber}`].filter(Boolean).join(' · ')
}

export const travellerInitials = ({ first, last }) => `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase()
