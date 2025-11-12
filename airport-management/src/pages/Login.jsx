import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useUsers } from '../contexts/UserContext'

export default function Login() {
  const { login } = useAuth()
  const { getUserByEmail } = useUsers()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  const handleSubmit = (e) => { 
    e.preventDefault()
    const found = getUserByEmail(email)
    if(!found) return setError('No user with that email. Register first.')
    if(found.password !== password) return setError('Invalid credentials')
    login({ email, password })
    nav('/')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/Images/login-image.png')" }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Form */}
      <div className="relative z-10 max-w-md w-full p-6 bg-white rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            className="w-full p-2 border rounded"
            value={password}
            onChange={e => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
          />
          <button className="w-full py-2 bg-sky-700 text-white rounded hover:bg-sky-800 transition">
            Sign in
          </button>
        </form>
        <div className="mt-3 text-sm text-center">
          Don't have an account? 
          <Link to="/register" className="text-sky-700 ml-1">Register</Link>
        </div>
      </div>
    </div>
  )
}
