import React from 'react'

export default function Badge({ children, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-700',
    gray: 'bg-gray-100 text-gray-700',
  }
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorMap[color] || colorMap.blue}`}>
      {children}
    </span>
  )
}
