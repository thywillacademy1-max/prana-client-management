const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function apiRequest(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`)

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to connect to the server')
  }

  return data
}
