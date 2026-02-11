const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

function normalize(obj) {
  if (!obj || typeof obj !== 'object') return obj
  if (Array.isArray(obj)) return obj.map(normalize)
  const out = { ...obj }
  if (out._id) {
    out.id = String(out._id)
    delete out._id
  }
  return out
}

async function request(path, opts = {}) {
  const headers = opts.headers || {}
  const token = localStorage.getItem('admin_token')
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const err = new Error(data.error || res.statusText)
    err.status = res.status
    // clear token on 401
    if (res.status === 401) localStorage.removeItem('admin_token')
    throw err
  }
  const data = await res.json().catch(() => null)
  return normalize(data)
}

export default { request }
