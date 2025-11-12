import React from 'react'
import { useTickets } from '../contexts/TicketContext'
import { useUsers } from '../contexts/UserContext'

export default function Bookings(){
    const { tickets } = useTickets()
    const { users } = useUsers()

    // Map user -> tickets
    const userBookings = users.map(u => ({ user: u, tickets: tickets.filter(t => (t.bookedBy||[]).includes(u.id)) }))

    return (
        <div 
            className="min-h-screen py-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/Images/bookings.png')" }} 
        >
           
            <div className="bg-black bg-opacity-30 min-h-screen p-6">
                <h2 className="text-3xl font-bold mb-8 text-sky-200 text-center">User Bookings</h2>
                <div className="space-y-6">
                    {userBookings.map((ub, idx) => (
                        <div 
                            key={ub.user.id} 
                            className="bg-white bg-opacity-90 p-5 rounded-2xl shadow-lg transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 animate-fadeIn"
                            style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
                        >
                            <div className="font-semibold text-lg text-sky-700">{ub.user.name || ub.user.email}</div>
                            {ub.tickets.length === 0 ? (
                                <div className="text-sm text-gray-600 mt-2">No bookings</div>
                            ) : (
                                <div className="mt-3 grid md:grid-cols-2 gap-3">
                                    {ub.tickets.map(t => (
                                        <div 
                                            key={t.id} 
                                            className="p-3 border rounded-lg bg-sky-50 hover:bg-sky-100 transition transform hover:scale-105 shadow-sm"
                                        >
                                            <div className="font-bold text-sky-700">{t.flightNo} — {t.from}→{t.to}</div>
                                            <div className="text-sm text-gray-700">{new Date(t.time).toLocaleString()} • Gate {t.gate}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tailwind animation keyframe */}
            <style>
                {`
                    @keyframes fadeIn {
                        0% { opacity: 0; transform: translateY(20px); }
                        100% { opacity: 1; transform: translateY(0); }
                    }
                    .animate-fadeIn {
                        animation: fadeIn 0.5s ease forwards;
                    }
                `}
            </style>
        </div>
    )
}
