export function sanitizePath(to) {
  if (!to) return '/'
  // If 'to' is an object (location descriptor), only sanitize pathname
  if (typeof to === 'object' && to.pathname) {
    return { ...to, pathname: sanitizePath(to.pathname) }
  }
  let s = String(to)
  // remove any protocol-like content
  s = s.replace(/^[a-zA-Z]+:\/\//, '')
  // replace backslashes with forward slashes
  s = s.replace(/\\+/g, '/')
  // ensure it starts with a single slash
  if (!s.startsWith('/')) s = '/' + s
  // remove suspicious characters
  s = s.replace(/\0/g, '')
  return s
}

export function sanitizeNavigate(navigate) {
  return (to, options) => navigate(sanitizePath(to), options)
}
