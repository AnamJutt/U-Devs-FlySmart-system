import React from 'react'
import { createContext, useContext, useEffect, useState } from 'react'
const AuthContext = createContext()

export function AuthProvider({ children }){
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ams_auth_user')) ?? null }
        catch { return null }
    })
const [loading, setLoading] = useState(false)

useEffect(() => {
localStorage.setItem('ams_auth_user', JSON.stringify(user))
}, [user])

const login = ({ email, password }) => {
setLoading(true)
// Frontend-only: we'll accept any user that exists in UserContext.
// Actual validation occurs in Login page (checks user store)
setTimeout(() => setLoading(false), 300)
setUser({ email })
return true
}
const logout = () => { setUser(null) }
const register = ({ email }) => { setUser({ email }) }

return (
<AuthContext.Provider value={{ user, loading, login, logout, register }}>
    {children}
</AuthContext.Provider>
)
}

export function useAuth(){ return useContext(AuthContext) }