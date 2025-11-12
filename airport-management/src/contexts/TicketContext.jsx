import React from 'react'
import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const TicketContext = createContext()

export function TicketProvider({ children }){
    const [tickets, setTickets] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ams_tickets')) ?? sampleTickets() }
        catch { return sampleTickets() }
    })


useEffect(() => { localStorage.setItem('ams_tickets', JSON.stringify(tickets)) }, [tickets])

const addTicket = (t) => { 
    const newT = { id: uuidv4(), ...t }; 
    setTickets(prev => [newT, ...prev]); 
    return newT }
const updateTicket = (id, updates) => { 
    setTickets(prev => prev.map(t => t.id===id?{...t,...updates}:t)) }
const deleteTicket = (id) => { 
    setTickets(prev => prev.filter(t => t.id !== id)) }


// booking link: each ticket contains bookedBy: array of user ids
const bookTicket = (ticketId, userId) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, bookedBy: Array.from(new Set([...(t.bookedBy||[]), userId])) } : t))
}
const unbookTicket = (ticketId, userId) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, bookedBy: (t.bookedBy||[]).filter(id=>id!==userId) } : t))
}


return (
<TicketContext.Provider value={{ tickets, addTicket, updateTicket, deleteTicket, bookTicket, unbookTicket }}>
    {children}
</TicketContext.Provider>
)
}
export function useTickets(){ return useContext(TicketContext) }


function sampleTickets(){
return [
{ id: 't-1', flightNo: 'AM101', from: 'Barka', to: 'Dubai', time: '2025-12-01T08:30', gate: 'A1', status: 'On Time', bookedBy: [] },
{ id: 't-2', flightNo: 'AM202', from: 'Barka', to: 'Muscat', time: '2025-12-01T10:00', gate: 'B3', status: 'Delayed', bookedBy: [] }
]
}