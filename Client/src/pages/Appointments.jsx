import { useState, useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { getTokenInfo, loadAppointments, upcomingOnly, formatDate, formatTime, nameOf as lookupName } from '../utils/appointments.js'
import './Styles.css'

// page text for each role
const PAGE_TEXT = {
    admin: { title: 'Upcoming appointments', intro: 'Every upcoming appointment booked at the salon.' },
    stylist: { title: 'Your upcoming schedule', intro: 'The clients booked in your chair.' },
    client: { title: 'Your upcoming appointments', intro: 'Your next visits with us.' },
};

function Appointments() {
    const navigate = useNavigate();
    const tokenInfo = getTokenInfo();
    const role = (tokenInfo?.role || '').toLowerCase();

    const [appointments, setAppointments] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // loads the appointments (the server picks which ones based on the user's role)
    // and the user list (for names) when the page opens
    useEffect(() => {
        if (!tokenInfo) return;
        loadAppointments(tokenInfo.userId)
            .then((data) => {
                setAppointments(data.appointments);
                setUsers(data.users);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // anyone who isn't logged in is sent back to the login page
    if (!tokenInfo) return <Navigate to="/" replace />;

    const nameOf = (id) => lookupName(users, id);

    // stylists don't need a stylist column and clients don't need a client column
    const showStylist = role !== 'stylist';
    const showClient = role !== 'client';

    // only appointments that haven't started yet, soonest first
    const upcoming = upcomingOnly(appointments);
    const text = PAGE_TEXT[role] || PAGE_TEXT.client;

    return (
    <>
        <Navbar />
        <main>
            <div>
                <h1>{text.title}</h1>
                <p>{text.intro}</p>

                {loading && <p>Loading appointments...</p>}
                {error && <p className="form-message error">{error}</p>}

                {!loading && !error && (upcoming.length === 0 ? (
                    <section className="card">
                        <h2>No upcoming appointments</h2>
                        <p>Nothing is on the books yet.</p>
                        <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); navigate('/book'); }}>
                            Book an appointment
                        </a>
                    </section>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Reservation #</th>
                                <th>Date</th>
                                <th>Time</th>
                                {showStylist && <th>Stylist</th>}
                                {showClient && <th>Client</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {upcoming.map((a) => (
                                <tr key={a.id}>
                                    <td>{a.id}</td>
                                    <td>{formatDate(a)}</td>
                                    <td>{formatTime(a.startTime)} – {formatTime(a.endTime)}</td>
                                    {showStylist && <td>{nameOf(a.stylistId)}</td>}
                                    {showClient && <td>{nameOf(a.clientId)}</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ))}
            </div>
        </main>
    </>
    )
}

export default Appointments;
