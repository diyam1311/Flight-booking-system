// Small helpers for the Profile page.

// "+919876543210" -> "+91 98765 43210".  Anything else is shown as it is.
export function formatMobile(mobile = '') {
  const digits = mobile.replace(/\s/g, '')
  const match = digits.match(/^\+91(\d{5})(\d{5})$/)
  return match ? `+91 ${match[1]} ${match[2]}` : mobile
}

// "4321" -> "···· ···· 4321"  (how a saved government ID is shown: only the last 4 characters)
export const maskGovId = (last4) => `···· ···· ${last4}`

// Checks the form before saving. -> { govId: 'message' } (empty object = all fine)
//   masked : the untouched government ID text. If the box still shows it, the ID was not changed.
export function validateProfile({ fullName, dob, govId }, masked) {
  const errors = {}
  if (!fullName?.trim() || fullName.trim().length < 2) errors.fullName = 'Enter your full name'
  if (!dob) errors.dob = 'Select your date of birth'
  if (govId !== masked && !/^\d{12}$/.test(govId)) {
    errors.govId = 'Enter a valid 12-digit ID number'
  }
  return errors
}
