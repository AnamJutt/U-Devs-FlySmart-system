import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { UserProvider } from './contexts/UserContext'
import { TicketProvider } from './contexts/TicketContext'


createRoot(document.getElementById('root')).render(
<React.StrictMode>
  <BrowserRouter>
   <AuthProvider>
    <UserProvider>
      <TicketProvider>
        <App />
      </TicketProvider>
     </UserProvider>
    </AuthProvider>
  </BrowserRouter>
</React.StrictMode>
)