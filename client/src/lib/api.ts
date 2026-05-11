const API_BASE = 'http://localhost:3000'

export const getCsrfToken = async () => {
  const res = await fetch('http://localhost:3000/api/v1/csrf-token', {
    credentials: 'include'
  })

  const data = await res.json()

  return data.csrfToken
}

export const apiFetch = async (path: string, options: RequestInit = {}) => {
  const csrfToken = await getCsrfToken()
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,
      ...options.headers
    },
    credentials: 'include'
  })

  return res
}
