import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'



export default function Splash() {
 
return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center 
      bg-cover bg-center text-brown-700 py-20" 
      style={{ backgroundImage: "url('/Images/heroimage.png')" }}>
        <h1 className="text-5xl font-extrabold mb-4">Welcome to FlySmart</h1>
        <p className="max-w-2xl mb-6 text-lg-xl">
          Manage flights, bookings, and users seamlessly — an intelligent system designed for efficiency and clarity.
        </p>
        <div className="space-x-4">
          <Link to="/login" className="bg-white text-sky-700 px-6 py-2 rounded shadow hover:bg-slate-100">
            Login
          </Link>
          <Link to="/register" className="border border-white px-6 py-2 rounded hover:bg-white hover:text-sky-700">
            Register
          </Link>
        </div>
      </section>
      {/* About Section */}
<section
  id="about"
  className="py-20 px-6 bg-gradient-to-b from-white to-slate-100"
>
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
    {/* Left Content */}
    <div className="md:w-1/2 text-center md:text-left">
      <h2 className="text-4xl font-extrabold mb-4 text-sky-700">About Us</h2>
      <p className="text-lg text-gray-700 mb-6">
        Our <span className="font-semibold text-sky-700">Airport Management System</span> is built to streamline 
        flight operations, user management, and ticket booking.  
        Designed for modern airports, it ensures efficiency, transparency, and a better experience 
        for both administrators and passengers.
      </p>

      {/* Feature Icons with hover effects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
        {[
          { icon: "fa-plane", text: "Real-time Flight Management" },
          { icon: "fa-users", text: "User & Staff Management" },
          { icon: "fa-ticket-alt", text: "Seamless Ticket Booking" },
          { icon: "fa-chart-line", text: "Analytics & Performance Reports" },
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-center space-x-3 bg-white p-3 rounded-xl shadow-md 
            transform transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:bg-sky-100"
          >
            <div className="bg-sky-100 p-3 rounded-full transition-transform duration-300 hover:rotate-12">
              <i className={`fas ${item.icon} text-sky-700 text-xl`}></i>
            </div>
            <p className="text-gray-700 font-medium">{item.text}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Right Image */}
    <div className="md:w-1/2 flex justify-center animate-fade-in">
      <img
        src="/Images/aboutimage.jpeg"
        alt="About FlySmart"
        className="rounded-2xl shadow-2xl w-full max-w-md 
        object-cover hover:scale-105 transition-transform duration-700"
      />
    </div>
  </div>
</section>

    {/* Contact Section */}
<section
  id="contact"
  className="relative py-20 px-6 bg-gradient-to-b from-sky-600 to-sky-800 text-white text-center"
>
  {/* Overlay Effect */}
  <div className="absolute inset-0 bg-black bg-opacity-40"></div>

  <div className="relative z-10 max-w-3xl mx-auto">
    <h2 className="text-4xl font-extrabold mb-4">Contact Us</h2>
    <p className="text-lg text-slate-200 mb-10">
      Have questions or feedback? We’d love to hear from you.  
      Fill out the form below and our team will get back to you shortly.
    </p>

    <form className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-xl p-8 space-y-4">
      <div className="flex flex-col space-y-3">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg border border-sky-300
           bg-white bg-opacity-90 text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg border border-sky-300 bg-white bg-opacity-90
           text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <textarea
          placeholder="Message"
          className="w-full p-3 rounded-lg border border-sky-300 bg-white bg-opacity-90
           text-gray-800 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-white text-sky-700 font-semibold rounded-lg shadow-md
         hover:bg-sky-100 transition duration-300"
      >
        Send Message ✈️
      </button>
    </form>

    {/* Optional Contact Info Below */}
    <div className="mt-10 text-slate-200">
      <p>📞 +92 (300) 123-4567</p>
      <p>📧 support@flysmart.com</p>
      <p>🏢 123 Airport Road, Karachi, Pakistan</p>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="bg-sky-700 text-white text-center py-4 mt-auto">
        <p>© {new Date().getFullYear()} Airport Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}