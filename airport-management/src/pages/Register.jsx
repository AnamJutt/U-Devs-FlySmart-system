import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from '../contexts/UserContext'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const { addUser, getUserByEmail } = useUsers()
  const { register } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return setError('Please fill required fields')
    if (getUserByEmail(form.email)) return setError('User already exists')
    addUser(form)
    register({ email: form.email })
    nav('/dashboard')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/Images/register-image.jpg')" }}
    >
      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Form */}
      <div className="relative z-10 max-w-md w-full p-6 bg-white rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name"
          />
          <input
            className="w-full p-2 border rounded"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
          />
          <input
            className="w-full p-2 border rounded"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            type="password"
            placeholder="Password"
          />
          <button className="w-full py-2 bg-sky-700 text-white rounded hover:bg-sky-800 transition">
            Create Account
          </button>
        </form>
      </div>
    </div>
  )
}
