import React from 'react'

export default function Section({ title, subtitle, children, className = '' }) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-8">
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="lead mt-3 mx-auto">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
