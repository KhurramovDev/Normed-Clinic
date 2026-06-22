import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})

// ── JWT token interceptor ──
api.interceptors.request.use(config => {
  const token = localStorage.getItem('normed_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ── 401 → /login ga yo'naltirish ──
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401 && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('normed_token')
      localStorage.removeItem('normed_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  me: ()        => api.get('/auth/me'),
}

export const appointmentApi = {
  create:       (data)         => api.post('/appointments', data),
  getAll:       (status)       => api.get('/appointments', { params: status ? { status } : {} }),
  updateStatus: (id, status)   => api.put(`/appointments/${id}/status`, { status }),
  delete:       (id)           => api.delete(`/appointments/${id}`),
}

export const doctorApi = {
  getAll:  (all = false) => api.get('/doctors', { params: all ? { all: true } : {} }),
  getOne:  (id)          => api.get(`/doctors/${id}`),
  create:  (data)        => api.post('/doctors', data),
  update:  (id, data)    => api.put(`/doctors/${id}`, data),
  delete:  (id)          => api.delete(`/doctors/${id}`),
}

export default api

