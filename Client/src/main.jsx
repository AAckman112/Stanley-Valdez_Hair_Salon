import { StrictMode } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import StylistDashboard from './pages/StylistDashboard.jsx'
import ClientDashboard from './pages/ClientDashboard.jsx'
import Appointments from './pages/Appointments.jsx'
import Gallery from './pages/Gallery.jsx'
import Book from './pages/Book.jsx'
import Stylists from './pages/Stylists.jsx'
import ChangePassword from './pages/ChangePassword.jsx'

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
        <Route path="/book" element={<Book />}/>
        <Route path="/stylists" element={<Stylists />}/>

        <Route path="/change-password" element={<ChangePassword />}/>
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
