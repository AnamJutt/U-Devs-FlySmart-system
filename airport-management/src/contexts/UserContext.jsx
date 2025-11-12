import React from 'react'
import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'


const UserContext = createContext()

export function UserProvider({ children }){
    const [users, setUsers] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ams_users')) ?? [] }
        catch { return [] }
    })


useEffect(() => { localStorage.setItem('ams_users', JSON.stringify(users)) }, [users])

const addUser = (user) => {
    const newUser = { id: uuidv4(), createdAt: Date.now(), ...user }
    setUsers(prev => [newUser, ...prev])
    return newUser
}
const updateUser = (id, updates) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u))
}
const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id))
}
const getUserByEmail = (email) => users.find(u => u.email === email)

return (
<UserContext.Provider value={{ users, addUser, updateUser, deleteUser, getUserByEmail }}>
    {children}
</UserContext.Provider>
)
}
export function useUsers(){ return useContext(UserContext) }