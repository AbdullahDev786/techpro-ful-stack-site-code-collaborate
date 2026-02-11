import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import http from '../../api/http'

export default function ServicesSection() {
  const [services, setServices] = useState([])

  useEffect(() => {
    http.request('/api/services')
      .then(setServices)
      .catch(() => setServices([]))
  }, [])

  if (!services.length) return null

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service._id} className="bg-white p-6 rounded shadow">
              {service.image && (
                <img src={service.image} alt="" className="mb-4 rounded" />
              )}
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.shortDescription}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-primary">View All Services</Link>
        </div>
      </div>
    </section>
  )
}
