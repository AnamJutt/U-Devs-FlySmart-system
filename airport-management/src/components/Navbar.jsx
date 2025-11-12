import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'


export default function Navbar(){

const { user, logout } = useAuth()
const nav = useNavigate()

return (
<nav className="bg-sky-700 text-white p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link to="/">FlySmart</Link>
        </div>

        {user ? (
          <div className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/tickets" className="hover:underline">Flights</Link>
            <Link to="/users" className="hover:underline">Users</Link>
            <Link to="/bookings" className="hover:underline">Bookings</Link>
            <button
              onClick={() => {
                logout()
                nav('/login')
              }}
              className="ml-4 px-3 py-1 bg-white text-sky-700 rounded"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <Link to="/login" className="ml-4 px-3 py-1 bg-white text-sky-700 rounded">Login</Link>
            <Link to="/register" className="ml-2 px-3 py-1 border border-white rounded hover:bg-white hover:text-sky-700">Register</Link>
          </div>
        )}
      </div>
    </nav>
  )
}