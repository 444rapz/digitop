import axios from 'axios'

const API_BASE = 'http://localhost/digitop/backend/controllers'

// Ambil API key dari localStorage
const getApiKey = () => localStorage.getItem('api_key') || ''

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
})

// Otomatis sisipkan API Key di setiap request
api.interceptors.request.use((config) => {
  const key = getApiKey()
  if (key) config.headers['X-API-Key'] = key
  return config
})

// =====================
// AUTH
// =====================
export const login = (email, password) =>
  api.post('/auth.php?action=login', { email, password })

export const register = (nama, email, password) =>
  api.post('/auth.php?action=register', { nama, email, password })

export const logout = () =>
  api.post('/auth.php?action=logout')

export const getMe = () =>
  api.get('/auth.php?action=me')

// =====================
// KATEGORI
// =====================
export const getKategori = () =>
  api.get('/kategori.php')

export const getKategoriById = (id) =>
  api.get(`/kategori.php?id=${id}`)

export const createKategori = (data) =>
  api.post('/kategori.php', data)

export const updateKategori = (id, data) =>
  api.put(`/kategori.php?id=${id}`, data)

export const deleteKategori = (id) =>
  api.delete(`/kategori.php?id=${id}`)

// =====================
// PRODUK
// =====================
export const getProduk = (params = {}) => {
  const q = new URLSearchParams(params).toString()
  return api.get(`/produk.php${q ? '?' + q : ''}`)
}

export const getProdukById = (id) =>
  api.get(`/produk.php?id=${id}`)

export const createProduk = (data) =>
  api.post('/produk.php', data)

export const updateProduk = (id, data) =>
  api.put(`/produk.php?id=${id}`, data)

export const deleteProduk = (id) =>
  api.delete(`/produk.php?id=${id}`)
