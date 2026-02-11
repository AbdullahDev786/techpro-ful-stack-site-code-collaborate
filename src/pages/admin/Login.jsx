import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import http from '../../api/http'

export default function AdminLogin() {
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    try {
      const data = await http.request('/api/auth/login', { method: 'POST', body: JSON.stringify({ username: user, password: pass }), headers: { 'Content-Type': 'application/json' } })
      if (data?.token) {
        localStorage.setItem('admin_token', data.token)
        nav('/admin')
      }
    } catch (err) {
      alert(err.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <form onSubmit={submit} className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Admin Login</h2>
        <label className="block text-sm text-gray-600">Username</label>
        <input value={user} onChange={e=>setUser(e.target.value)} className="w-full p-3 border rounded mb-3" />
        <label className="block text-sm text-gray-600">Password</label>
        <input type="password" value={pass} onChange={e=>setPass(e.target.value)} className="w-full p-3 border rounded mb-4" />
        <button className="btn-primary w-full">Sign in</button>
      </form>
    </div>
  )
}
