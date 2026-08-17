import api from './api'

export const registrationApi = {
  getAll: (params) => api.get('/registrations', { params }),
  getOne: (id) => api.get(`/registrations/${id}`),
  create: (data) => api.post('/registrations', data),
  update: (id, data) => api.put(`/registrations/${id}`, data),
  remove: (id) => api.delete(`/registrations/${id}`),
  getByEvent: (eventId, params) => api.get(`/registrations/event/${eventId}`, { params }),
}