import React, { useState } from 'react'
import { useTickets } from '../contexts/TicketContext'
import { useUsers } from '../contexts/UserContext'
import ModalConfirm from '../components/ModalConfirm'

export default function Tickets() {
  const { tickets, addTicket, updateTicket, deleteTicket, bookTicket, unbookTicket } = useTickets()
  const { users } = useUsers()
  const [form, setForm] = useState({ flightNo:'', from:'', to:'', time:'', gate:'', status:'On Time' })
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if(editing) {
      updateTicket(editing, form)
      setEditing(null)
      setForm({ flightNo:'', from:'', to:'', time:'', gate:'', status:'On Time' })
    } else {
      addTicket(form)
    }
  }

  return (
    <div 
      className="min-h-screen bg-cover bg-center py-10"
      style={{ 
        backgroundImage: "url('/Images/tickets.jpeg')"
      }}
    >
    
      <div className="bg-black bg-opacity-30 min-h-screen p-6">
        <h2 className="text-3xl font-bold mb-6 text-sky-200 text-center">Flights / Tickets</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white bg-opacity-90 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <h3 className="font-semibold mb-4 text-lg text-gray-700">{editing ? 'Edit ticket' : 'Add ticket'}</h3>
            <form onSubmit={submit} className="space-y-3">
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.flightNo} onChange={e => setForm({...form, flightNo: e.target.value})} placeholder="Flight No" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.from} onChange={e => setForm({...form, from: e.target.value})} placeholder="From" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.to} onChange={e => setForm({...form, to: e.target.value})} placeholder="To" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.time} onChange={e => setForm({...form, time: e.target.value})} placeholder="Time (ISO)" />
              <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.gate} onChange={e => setForm({...form, gate: e.target.value})} placeholder="Gate" />
              <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-sky-300" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                <option>On Time</option>
                <option>Delayed</option>
                <option>Cancelled</option>
              </select>
              <button className="w-full py-3 bg-sky-700 text-white rounded-lg hover:bg-sky-800 transform hover:scale-105 transition-all duration-300">
                {editing ? 'Update' : 'Add'}
              </button>
            </form>
          </div>

          {/* Tickets List */}
          <div className="space-y-4">
            {tickets.map(t => (
              <div key={t.id} className="p-4 border rounded-2xl bg-white bg-opacity-90 shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-lg text-sky-700">{t.flightNo} — {t.from}→{t.to}</div>
                    <div className="text-sm text-gray-600">{new Date(t.time).toLocaleString()} • Gate {t.gate} • {t.status}</div>
                    <div className="text-sm text-gray-500 mt-1">Booked: {(t.bookedBy||[]).length}</div>
                  </div>
                  <div className="flex flex-col space-y-2 text-right">
                    <button onClick={() => { setEditing(t.id); setForm({ flightNo:t.flightNo, from:t.from, to:t.to, time:t.time, gate:t.gate, status:t.status }) }} className="px-3 py-1 border rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition">Edit</button>
                    <button onClick={() => setConfirm(t.id)} className="px-3 py-1 border rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition">Delete</button>
                  </div>
                </div>

                {/* Booking Section */}
                <div className="mt-3 space-y-2">
                  <select onChange={(e)=>{ const uid=e.target.value; if(!uid) return; bookTicket(t.id, uid) }} defaultValue="" className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-sky-300">
                    <option value="">Book for user...</option>
                    {users.map(u=> <option key={u.id} value={u.id}>{u.name||u.email}</option>)}
                  </select>
                  {(t.bookedBy||[]).map(uid => (
                    <div key={uid} className="flex justify-between text-sm items-center bg-sky-50 p-2 rounded-lg">
                      <span>{users.find(u=>u.id===uid)?.name || users.find(u=>u.id===uid)?.email}</span>
                      <button onClick={()=>unbookTicket(t.id, uid)} className="text-red-600 hover:underline">Unbook</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {confirm && <ModalConfirm onConfirm={()=>{ deleteTicket(confirm); setConfirm(null) }} onCancel={()=>setConfirm(null)} message="Delete this ticket?" />}
      </div>
    </div>
  )
}
