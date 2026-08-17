import api from './api'

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  refreshTokens: (refreshToken) => api.post('/auth/refresh-tokens', { refreshToken }),
  getMe: () => api.get('/auth/me'),
}