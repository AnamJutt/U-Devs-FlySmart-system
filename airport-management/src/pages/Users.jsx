import React, { useState } from 'react'
import { useUsers } from '../contexts/UserContext'
import ModalConfirm from '../components/ModalConfirm'

export default function Users() {
  const { users, addUser, updateUser, deleteUser } = useUsers()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [confirm, setConfirm] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if(editing) {
      updateUser(editing, form)
      setEditing(null)
      setForm({ name:'', email:'', password:'' })
    } else {
      addUser(form)
    }
  }

  const startEdit = (u) => { 
    setEditing(u.id)
    setForm({ name: u.name, email: u.email, password: u.password || '' })
  }

  return (
    <div 
      className="min-h-screen py-10 bg-cover bg-center"
      style={{ backgroundImage: "url('/Images/users.jpeg')" }}
    >
     
      <div className="bg-black bg-opacity-30 min-h-screen p-6">
        <h2 className="text-3xl font-bold mb-8 text-sky-200 text-center">Manage Users</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white bg-opacity-90 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <h3 className="font-semibold mb-4 text-lg text-gray-700">{editing ? 'Edit user' : 'Add user'}</h3>
            <form onSubmit={submit} className="space-y-3">
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Password (optional)" />
              <button className="w-full py-3 bg-sky-700 text-white rounded-lg hover:bg-sky-800 transform hover:scale-105 transition-all duration-300">
                {editing ? 'Update' : 'Add'}
              </button>
            </form>
          </div>

          {/* Users List */}
          <div className="space-y-4">
            {users.length === 0 && <div className="text-white text-center">No users yet</div>}
            {users.map(u => (
              <div key={u.id} className="flex justify-between items-center p-4 border rounded-2xl bg-white bg-opacity-90 shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div>
                  <div className="font-bold text-sky-700">{u.name}</div>
                  <div className="text-sm text-gray-600">{u.email}</div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => startEdit(u)} className="px-3 py-1 border rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition transform hover:scale-105">Edit</button>
                  <button onClick={() => setConfirm(u.id)} className="px-3 py-1 border rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition transform hover:scale-105">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {confirm && (
          <ModalConfirm 
            onConfirm={() => { deleteUser(confirm); setConfirm(null) }} 
            onCancel={() => setConfirm(null)} 
            message="Delete this user?" 
          />
        )}
      </div>
    </div>
  )
}
