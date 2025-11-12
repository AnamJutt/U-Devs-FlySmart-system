import React, { useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Splash from './pages/Splash'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Tickets from './pages/Tickets'
import Bookings from './pages/Bookings'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import { useAuth } from './contexts/AuthContext'


export default function App(){
const { loading } = useAuth()


return (
<div className="min-h-screen bg-slate-50">
  <Navbar />
  <Routes>
    <Route path="/" element={<Splash />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
    <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
    <Route path="/tickets" element={<PrivateRoute><Tickets /></PrivateRoute>} />
    <Route path="/bookings" element={<PrivateRoute><Bookings /></PrivateRoute>} />
    <Route path="*" element={<div className="p-8">Page not found</div>} />
</Routes>
</div>
)
}