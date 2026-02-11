import React from 'react'

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-soft">
          <div className="text-sm text-gray-500">Services</div>
          <div className="text-2xl font-bold">Manage</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-soft">
          <div className="text-sm text-gray-500">Courses</div>
          <div className="text-2xl font-bold">Manage</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-soft">
          <div className="text-sm text-gray-500">Team</div>
          <div className="text-2xl font-bold">Manage</div>
        </div>
      </div>
    </div>
  )
}
