import { useNavigate, Navigate } from 'react-router-dom'
import UserManagement from '../components/UserManagement.jsx'
import Navbar from '../components/Navbar.jsx'
import stanPhoto from '../assets/Stan_Trunk.png'
import './Styles.css'

// reads the logged in user's info (username, role) out of the saved login token
function getTokenInfo() {
    const token = localStorage.getItem('authToken');
    if (!token) return null;
    try {
        // a token is three parts joined by dots; the middle part holds the data
        const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(atob(payload));
    } catch {
        return null;
    }
}

function AdminDashboard() {
    const tokenInfo = getTokenInfo();

    // anyone who isn't a logged in admin is sent back to the login page
    if (!tokenInfo || tokenInfo.role !== 'admin') return <Navigate to="/" replace />;

    return (
    <>
        <Navbar />
        <main>
            <div>

                <h1>Welcome back, Admin</h1>
                <p>View details, manage appointments, or adjust your preferences.</p>

                {/* User CRUD: the admin can add, edit and delete users*/}
                <section id="users">
                    <UserManagement currentUsername={tokenInfo.username} />
                </section>


            </div>

            {/* R Col: salon photo */}
            <aside className="side-photo">
                <img src={stanPhoto} alt="Stanley Valdez" />
            </aside>
        </main>
    </>
    )
}

export default AdminDashboard;
