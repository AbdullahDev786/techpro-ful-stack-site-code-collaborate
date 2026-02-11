import React from 'react'

export default function Card({ title, subtitle, children, footer, image }) {
  return (
    <article className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 overflow-hidden border border-gray-100">
      {image && (
        <div className="h-44 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-6">
        {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        <div className="mt-4 text-gray-600 text-sm leading-relaxed">{children}</div>
      </div>

      {footer && <div className="p-4 border-t bg-gray-50 text-sm">{footer}</div>}
    </article>
  )
}
