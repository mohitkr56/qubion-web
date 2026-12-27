export function getSafeNext(value, fallback = '/account') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return fallback
  if (value.includes('\\') || /^[a-z][a-z\d+.-]*:/i.test(value)) return fallback
  if (['/login', '/auth/callback', '/onboarding'].includes(value.split(/[?#]/, 1)[0])) return fallback
  return value
}

export function rememberAuthNext(path) {
  try {
    window.sessionStorage.setItem('qubion-auth-next', getSafeNext(path))
  } catch {}
}

export function consumeAuthNext() {
  try {
    const path = window.sessionStorage.getItem('qubion-auth-next')
    window.sessionStorage.removeItem('qubion-auth-next')
    return getSafeNext(path)
  } catch {
    return '/account'
  }
}