import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('tryc_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ── Booking endpoints ──────────────────────
export const createBooking  = (data) => api.post('/bookings', data)
export const getBookings    = ()     => api.get('/bookings')
export const updateBooking  = (id, data) => api.patch(`/bookings/${id}`, data)

// ── Workshop endpoints ─────────────────────
export const getWorkshops   = ()     => api.get('/workshops')
export const createWorkshop = (data) => api.post('/workshops', data)

// ── Project endpoints ──────────────────────
export const getProjects    = ()     => api.get('/projects')
export const createProject  = (data) => api.post('/projects', data)

// ── Auth endpoints ─────────────────────────
export const adminLogin  = (data) => api.post('/auth/login', data)
export const adminVerify = ()     => api.get('/auth/verify')

// ── Contact endpoint ───────────────────────
export const sendMessage = (data) => api.post('/contact', data)

export default api
