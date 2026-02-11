import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import http from '../../api/http'

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('loading') // loading, ok, invalid

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) return setStatus('invalid')
    let mounted = true
    http.request('/api/auth/me').then(() => { if (mounted) setStatus('ok') }).catch(() => { if (mounted) setStatus('invalid') })
    return () => { mounted = false }
  }, [])

  if (status === 'loading') return <div className="p-8">Checking session...</div>
  if (status === 'invalid') return <Navigate to="/admin/login" replace />
  return children
}
