const SESSION_KEY = 'mobiyantra_auth_tab_v1'

export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY)
}

export function loadSession() {
  try {
    const user = JSON.parse(sessionStorage.getItem(SESSION_KEY))
    return user && typeof user.email === 'string' && typeof user.name === 'string' ? user : null
  } catch {
    return null
  }
}

export function saveSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

