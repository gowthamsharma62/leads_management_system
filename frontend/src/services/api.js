import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const leadsAPI = {
  getAll: async (params = {}) => {
    const response = await api.get('/api/leads', { params })
    return response.data
  },
  
  getById: async (id) => {
    const response = await api.get(`/api/leads/${id}`)
    return response.data
  },
  
  update: async (id, data) => {
    const response = await api.patch(`/api/leads/${id}`, data)
    return response.data
  },
  
  delete: async (id) => {
    const response = await api.delete(`/api/leads/${id}`)
    return response.data
  },
}

export const statsAPI = {
  getStats: async () => {
    const response = await api.get('/api/stats')
    return response.data
  },
}

export default api

