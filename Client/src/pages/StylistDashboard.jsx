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
                <img src={stanPhoto} alt="Stanley Valdez" />
            </aside>
        </main>
    </body>
    )
}

export default StylistDashboard;
