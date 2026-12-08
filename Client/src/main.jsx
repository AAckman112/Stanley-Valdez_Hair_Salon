import { StrictMode } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import StylistDashboard from './pages/StylistDashboard.jsx'
import ClientDashboard from './pages/ClientDashboard.jsx'
import Appointments from './pages/Appointments.jsx'
import Gallery from './pages/Gallery.jsx'

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/stylist" element={<StylistDashboard />} />
        <Route path="/client" element={<ClientDashboard />} />
        <Route path="/appointments" element={<Appointments />}/>
        <Route path="/gallery" element={<Gallery />}/>
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
