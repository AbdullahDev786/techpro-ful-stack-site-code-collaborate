import React, { useEffect, useState } from 'react'
import { coursesApi } from '../../api/adminApi'

function Editor({ onSave, item }){
  const [title, setTitle] = useState(item?.title||'')
  const [duration, setDuration] = useState(item?.duration||'')
  return (
    <form onSubmit={e=>{e.preventDefault(); onSave({ title, duration })}} className="space-y-3">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Course name" className="w-full p-2 border rounded" />
      <input value={duration} onChange={e=>setDuration(e.target.value)} placeholder="Duration" className="w-full p-2 border rounded" />
      <div className="flex gap-2"><button className="btn-primary">Save</button></div>
    </form>
  )
}

export default function CoursesAdmin(){
  const [list,setList] = useState([])
  const [editing,setEditing] = useState(null)

  useEffect(()=>{ (async ()=>{ try{ const list = await coursesApi.list(); setList(list) }catch(e){console.error(e); alert('Failed to load courses')} })() },[])

  async function create(data){
    try{ const item = await coursesApi.create(data); setList(l=>[item,...l]) }catch(e){ console.error(e); alert(e.message||'Create failed') }
  }
  async function save(id,data){
    try{ await coursesApi.update(id,data); setList(await coursesApi.list()); setEditing(null) }catch(e){ console.error(e); alert(e.message||'Update failed') }
  }
  async function remove(id){
    if (!confirm('Delete this course?')) return
    try{ await coursesApi.remove(id); setList(await coursesApi.list()) }catch(e){ console.error(e); alert(e.message||'Delete failed') }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Courses Manager</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-1 bg-white p-4 rounded shadow-soft">
          <h3 className="font-semibold mb-3">Create Course</h3>
          <Editor onSave={create} />
        </div>
        <div className="md:col-span-2">
          <div className="space-y-3">
            {list.map(item=> (
              <div key={item.id} className="bg-white p-4 rounded shadow-soft flex justify-between items-start">
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-sm text-gray-500">{item.duration}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>setEditing(item)} className="text-sm text-blue-600">Edit</button>
                  <button onClick={()=>remove(item.id)} className="text-sm text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {editing && (
        <div className="bg-white p-4 rounded shadow-soft">
          <h3 className="font-semibold mb-3">Edit</h3>
          <Editor item={editing} onSave={(d)=>save(editing.id,d)} />
          <div className="mt-2"><button onClick={()=>setEditing(null)} className="text-sm text-gray-500">Cancel</button></div>
        </div>
      )}
    </div>
  )
}
