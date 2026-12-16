import { useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'


function Navbar() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    // returns "active" for the link that matches the page we're on, so only it gets underlined
    // (Overview is active on any of the three dashboards)
    function activeFor(...paths) {
        return paths.includes(pathname) ? 'active' : undefined;
    }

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

    // sends the user to the dashboard that matches their role (saved at login);
    // anyone without a recognized role goes back to the login page
    function switchToDashboard(e){
        e.preventDefault();
        const role = (localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || '').toLowerCase();
        const dashboards = { admin: '/admin', stylist: '/stylist', client: '/client' };
        navigate(dashboards[role] || '/');
    }

    function switchToGallery(){
        navigate('/gallery');
    }

    function switchToStylists(){
        navigate('/stylists');
    }

    return (
    <>
           <header>
            <strong>Stanley Valdez Salon</strong>

            <nav>
                <a href="#" className={activeFor('/admin', '/stylist', '/client')} onClick={switchToDashboard}>Overview</a>
                <a href="#" className={activeFor('/appointments')} onClick={switchToAppointments}>Appointments</a>
                <a href="#" className={activeFor('/gallery')} onClick={switchToGallery}>Gallery</a>
                <a href="#" className={activeFor('/stylists')} onClick={switchToStylists}>Stylists</a>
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
