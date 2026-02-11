import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import http from '../../api/http'

export default function AdminLayout({ children }) {
  const nav = useNavigate()
  const [me, setMe] = useState(null)

  useEffect(()=>{
    http.request('/api/auth/me').then(setMe).catch(()=>setMe(null))
  },[])
  function logout() {
    localStorage.removeItem('admin_token')
    nav('/admin/login')
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full text-white flex items-center justify-center font-bold">AP</div>
            <div>
              <h1 className="text-2xl font-extrabold">Admin Panel</h1>
              <div className="text-sm text-gray-500">{me ? `Signed in as ${me.username}` : 'Not signed in'}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-sm text-gray-600">Dashboard</Link>
            <button onClick={logout} className="text-sm text-red-600">Logout</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <aside className="md:col-span-1 bg-white rounded-lg p-4 shadow-soft">
            <nav className="space-y-2">
              <Link to="/admin" className="block px-3 py-2 rounded hover:bg-gray-50">Dashboard</Link>
              <Link to="/admin/services" className="block px-3 py-2 rounded hover:bg-gray-50">Services</Link>
              <Link to="/admin/courses" className="block px-3 py-2 rounded hover:bg-gray-50">Courses</Link>
              <Link to="/admin/team" className="block px-3 py-2 rounded hover:bg-gray-50">Team</Link>
              <Link to="/admin/beginners" className="block px-3 py-2 rounded hover:bg-gray-50">Beginners</Link>
            </nav>
          </aside>

          <main className="md:col-span-5">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
