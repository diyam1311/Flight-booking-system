const cookieName = 'mobiyantra_login_hint'

export function rememberedIdentifier() {
  try {
    const entry = document.cookie.split('; ').find((item) => item.startsWith(cookieName + '='))
    return entry ? decodeURIComponent(entry.slice(cookieName.length + 1)) : ''
  } catch {
    return ''
  }
}

export function rememberSuccessfulLogin({ identifier, password, remember }) {
  try {
    const id = identifier.trim()
    document.cookie = `${cookieName}=${remember ? encodeURIComponent(id) : ''}; Path=/login; Max-Age=${remember ? 31536000 : 0}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`
    if (remember && window.PasswordCredential && navigator.credentials) {
      const credential = new PasswordCredential({ id, password })
      navigator.credentials.store(credential).catch(() => {})
    }
  } catch {
    // Browser privacy settings can disable cookies or password storage.
  }
}
