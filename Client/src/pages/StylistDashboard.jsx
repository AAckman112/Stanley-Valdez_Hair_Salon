import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import MyAppointments from '../components/MyAppointments.jsx'
import stanPhoto from '../assets/Stan_Trunk.png'
import './Styles.css'

function StylistDashboard() {
    return(
    <body>
        <Navbar />
        <main>

            {/* L Col */}
            <div>

                <h1>Welcome back, Stylist</h1>
                <p>View details, manage appointments, or adjust your preferences.</p>

                {/* next appointment and history */}
                <MyAppointments />

            </div>

            {/* R Col: salon photo */}
            <aside className="side-photo">
                {/* account settings */}
                <section className="card">
                    <h2>Account</h2>
                    <p>Keep your account secure by updating your password.</p>
                    <Link to="/change-password" className="btn-primary">Change password</Link>
                </section>

                <img src={stanPhoto} alt="Stanley Valdez" />
            </aside>
        </main>
    </body>
    )
}

export default StylistDashboard;
