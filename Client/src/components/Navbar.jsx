import { useNavigate, Navigate } from 'react-router-dom'
import UserManagement from './UserManagement.jsx'
import './Navbar.css'


function Navbar() {
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userRole');
        sessionStorage.removeItem('authToken');
        sessionStorage.removeItem('userRole');
        navigate('/', { replace: true });
    }

    function switchToAppointments(){ 
        navigate('/appointments');
    }

    function switchToDashboard(){
        navigate('/dashboard');
    }

    function switchToGallery(){
        navigate('/gallery');
    }

    return (
    <>
           <header>
            <strong>Stanley Valdez Salon</strong>

            <nav>
                <a href="#">Overview</a>
                <a href="#" className="active" onClick={switchToAppointments}>Appointments</a>
                <a href="#" onClick={switchToGallery}>Gallery</a>
                <a href="#">Stylists</a>
            </nav>

            <div>
                <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); navigate('/book'); }}>Book Appointment</a>
                <button id="logoutBtn" className="btn-light" onClick={logout}>Logout</button>
            </div>
        </header>
        <main>

        </main>
    </>
    )
}

export default Navbar;
