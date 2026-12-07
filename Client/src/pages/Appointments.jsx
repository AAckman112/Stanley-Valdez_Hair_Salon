import { useNavigate, Navigate } from 'react-router-dom'
import './Appointments.css'
import Navbar from '../components/Navbar.jsx'


function Appointments() {

    return (
    <>
        <Navbar />
        <main>
            <h1>Appointments</h1>
            <p>This is the appointments page.</p>
        </main>
    </>
    )
}

export default Appointments;
