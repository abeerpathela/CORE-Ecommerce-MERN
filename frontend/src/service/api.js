import axios from 'axios';
import { catalog } from '../data/catalog';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  timeout: 7000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nova_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject({
    status: error.response?.status,
    message: error.response?.data?.message || error.message || 'Something went wrong',
  })
);

const simulateDelay = (value, delay = 450) =>
  new Promise((resolve) => window.setTimeout(() => resolve(value), delay));

export async function fetchProducts(params = {}) {
  try {
    const { data } = await api.get('/products', { params });
    return data;
  } catch (error) {
    if (process.env.NODE_ENV === 'production') throw error;
    const query = (params.search || '').toLowerCase();
    const filtered = catalog.filter((product) => {
      const matchesQuery = !query || `${product.name} ${product.category} ${product.description}`
        .toLowerCase().includes(query);
      const matchesCategory = !params.category || params.category === 'All' ||
        product.category === params.category;
      return matchesQuery && matchesCategory;
    });
    return simulateDelay({
      products: filtered,
      pagination: { page: 1, pages: 1, total: filtered.length, limit: filtered.length },
      source: 'demo',
    });
  }
}

export async function fetchProduct(id) {
  try {
    const { data } = await api.get(`/products/${encodeURIComponent(id)}`);
    return data.product || data;
  } catch (error) {
    if (process.env.NODE_ENV === 'production') throw error;
    const product = catalog.find((item) => item.id === id);
    if (!product) throw new Error('Product not found');
    return simulateDelay(product, 300);
  }
}

export async function authenticate(endpoint, payload) {
  const { data } = await api.post(`/auth/${endpoint}`, payload);
  return data;
}

export default api;
