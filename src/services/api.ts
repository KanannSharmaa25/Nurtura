const API_BASE = '/api'

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(err.message || `HTTP ${res.status}`)
  }
  return res.json()
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('nurtura_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// Hospitals
export async function fetchHospitals(params?: { city?: string; budget?: string; search?: string }) {
  const q = new URLSearchParams()
  if (params?.city && params.city !== 'All Cities') q.set('city', params.city)
  if (params?.budget && params.budget !== 'Any Budget') q.set('budget', params.budget)
  if (params?.search) q.set('search', params.search)
  const qs = q.toString()
  return request<{ hospitals: any[]; cities: string[]; budgetRanges: string[] }>(
    `/hospitals${qs ? `?${qs}` : ''}`,
  )
}

export async function fetchHospital(id: string) {
  return request<{ hospital: any }>(`/hospitals/${id}`)
}

// Auth
export async function login(email: string, password: string) {
  return request<{ token: string; user: { id: string; name: string; email: string } }>(
    '/auth/login',
    { method: 'POST', body: JSON.stringify({ email, password }) },
  )
}

export async function register(name: string, email: string, password: string) {
  return request<{ token: string; user: { id: string; name: string; email: string } }>(
    '/auth/register',
    { method: 'POST', body: JSON.stringify({ name, email, password }) },
  )
}

// User Profile
export async function fetchProfile() {
  return request<{ user: any }>('/users/profile', { headers: authHeaders() })
}

export async function updateProfile(data: Record<string, unknown>) {
  return request<{ user: any }>('/users/profile', {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
}

// Bookings
export async function fetchBookings() {
  return request<{ bookings: any[] }>('/bookings', { headers: authHeaders() })
}

export async function createBooking(data: Record<string, unknown>) {
  return request<{ booking: any }>('/bookings', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
}

export async function bookVisit(data: Record<string, unknown>) {
  return request<{ booking: any }>('/bookings/visit', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  })
}

export async function cancelBooking(id: string) {
  return request<{ booking: any }>(`/bookings/${id}/cancel`, {
    method: 'PUT',
    headers: authHeaders(),
  })
}

// Chatbot
export async function chatQuery(message: string, history?: { role: string; content: string }[]) {
  return request<{ response: { text: string; suggestions?: string[] } }>('/chatbot/query', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  })
}
