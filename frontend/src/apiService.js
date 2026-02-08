import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to request headers if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export const apiService = {
  // User APIs
  signup: (username, password) =>
    api.post('/users', { username, password }),
  
  login: (username, password) =>
    api.post('/users/login', { username, password }),
  
  logout: () =>
    api.post('/users/logout'),

  // Item APIs
  getItems: () =>
    api.get('/items'),
  
  createItem: (name, description, price) =>
    api.post('/items', { name, description, price }),

  // Cart APIs
  addToCart: (itemId, quantity = 1) =>
    api.post('/carts', { itemId, quantity }),
  
  getCart: (userId) =>
    api.get(`/carts/user/${userId}`),

  // Order APIs
  checkout: () =>
    api.post('/orders'),
  
  getOrders: (userId) =>
    api.get(`/orders/user/${userId}`),
};

export default api;
