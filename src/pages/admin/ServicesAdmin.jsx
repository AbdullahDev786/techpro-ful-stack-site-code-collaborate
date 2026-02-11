import React, { useEffect, useState } from 'react'
import { servicesApi } from '../../api/adminApi'

function Editor({ onSave, item }) {
  const [form, setForm] = useState({
    title: item?.title || '',
    shortDescription: item?.shortDescription || '',
    description: item?.description || '',
    image: item?.image || '',
    features: item?.features?.join('\n') || '',
    tools: item?.tools?.join('\n') || '',
    isActive: item?.isActive ?? true,
    order: item?.order || 0
  })

  function update(name, value) {
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function submit(e) {
    e.preventDefault()

    onSave({
      ...form,
      features: form.features.split('\n').map(v => v.trim()).filter(Boolean),
      tools: form.tools.split('\n').map(v => v.trim()).filter(Boolean)
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4">

      {/* TITLE */}
      <div>
        <label className="font-medium">Service Title *</label>
        <p className="text-sm text-gray-500">Example: Web Development, SEO, App Development</p>
        <input
          className="w-full p-2 border rounded"
          value={form.title}
          onChange={e => update('title', e.target.value)}
          required
        />
      </div>

      {/* SHORT DESCRIPTION */}
      <div>
        <label className="font-medium">Short Description *</label>
        <p className="text-sm text-gray-500">
          One-line summary shown on cards (max 200 characters)
        </p>
        <textarea
          className="w-full p-2 border rounded"
          maxLength={200}
          value={form.shortDescription}
          onChange={e => update('shortDescription', e.target.value)}
          required
        />
      </div>

      {/* FULL DESCRIPTION */}
      <div>
        <label className="font-medium">Full Description</label>
        <p className="text-sm text-gray-500">
          Detailed explanation shown on service detail page
        </p>
        <textarea
          className="w-full p-2 border rounded"
          rows={4}
          value={form.description}
          onChange={e => update('description', e.target.value)}
        />
      </div>

      {/* IMAGE */}
      <div>
        <label className="font-medium">Service Image URL</label>
        <p className="text-sm text-gray-500">
          Paste an image link (later we can add upload)
        </p>
        <input
          className="w-full p-2 border rounded"
          value={form.image}
          onChange={e => update('image', e.target.value)}
        />
      </div>

      {/* FEATURES */}
      <div>
        <label className="font-medium">Key Features</label>
        <p className="text-sm text-gray-500">
          One feature per line (used as bullet points)
        </p>
        <textarea
          className="w-full p-2 border rounded"
          rows={4}
          value={form.features}
          onChange={e => update('features', e.target.value)}
        />
      </div>

      {/* TOOLS */}
      <div>
        <label className="font-medium">Tools & Technologies</label>
        <p className="text-sm text-gray-500">
          One tool per line (React, Node, Docker, etc.)
        </p>
        <textarea
          className="w-full p-2 border rounded"
          rows={3}
          value={form.tools}
          onChange={e => update('tools', e.target.value)}
        />
      </div>

      {/* STATUS */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={e => update('isActive', e.target.checked)}
        />
        <span>Show this service on public website</span>
      </div>

      {/* ORDER */}
      <div>
        <label className="font-medium">Display Order</label>
        <p className="text-sm text-gray-500">
          Lower number = shown first
        </p>
        <input
          type="number"
          className="w-full p-2 border rounded"
          value={form.order}
          onChange={e => update('order', Number(e.target.value))}
        />
      </div>

      <button className="btn-primary w-full">Save Service</button>
    </form>
  )
}

export default function ServicesAdmin() {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)

  async function load() {
    const data = await servicesApi.list()
    setList(data)
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Services Manager</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Create New Service</h3>
          <Editor onSave={async d => { await servicesApi.create(d); load() }} />
        </div>

        <div className="md:col-span-2 space-y-3">
          {list.map(s => (
            <div key={s._id} className="bg-white p-4 rounded shadow flex justify-between">
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-gray-500">{s.shortDescription}</div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditing(s)} className="text-blue-600">Edit</button>
                <button onClick={async () => { await servicesApi.remove(s._id); load() }} className="text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <div className="bg-white p-4 rounded shadow mt-6">
          <h3 className="font-semibold mb-3">Edit Service</h3>
          <Editor item={editing} onSave={async d => { await servicesApi.update(editing._id, d); setEditing(null); load() }} />
        </div>
      )}
    </div>
  )
}
