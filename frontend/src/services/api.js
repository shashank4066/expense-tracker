import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const getExpenses = () => api.get('/expenses')

export const createExpense = (expense) => api.post('/expenses', expense)

export default api
