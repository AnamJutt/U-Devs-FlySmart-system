import React from 'react'
import { useTickets } from '../contexts/TicketContext'

export default function Dashboard(){
    const { tickets } = useTickets()

    return (
        <div 
            className="min-h-screen py-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/Images/dashboard.jpeg')" }} 
        >
          
            <div className="bg-black bg-opacity-30 min-h-screen p-6">
                <h1 className="text-3xl font-bold mb-6 text-sky-200 text-center">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {tickets.slice(0,3).map((t, idx) => (
                        <div 
                            key={t.id} 
                            className="p-6 bg-white bg-opacity-90 rounded-2xl shadow-lg transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105 animate-fadeIn"
                            style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'both' }}
                        >
                            <div className="font-bold text-lg text-sky-700">{t.flightNo} — {t.from} → {t.to}</div>
                            <div className="text-sm text-gray-700 mt-1">Time: {new Date(t.time).toLocaleString()}</div>
                            <div className="text-sm text-gray-700 mt-1">Gate: {t.gate} • Status: {t.status}</div>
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
