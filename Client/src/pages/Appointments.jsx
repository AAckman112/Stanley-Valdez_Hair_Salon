import { useState, useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { api, getTokenInfo, loadAppointments, upcomingOnly, formatDate, formatTime, nameOf as lookupName } from '../utils/appointments.js'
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
    
    //only admin and stylists can manage appointments (cancel, reschedule, etc.)
    const canManage = role === 'admin' || role === 'stylist';

    //sends PUT or DELETE for an appointment, then reloads the page
    async function send(method, a, body) {
        try {
            await api(`/api/appointments/${a.id}`, { method, body: body && JSON.stringify(body) });
            window.location.reload();
        } catch (err) {
            alert(err.message);
        }
    }

    //edit asks for date and times
    function edit(a) {
        const date = prompt('New date (YYYY-MM-DD):', String(a.date).slice(0, 10));
        const startTime = prompt('New start time (HH:MM):', a.startTime);
        const endTime = prompt('New end time (HH:MM):', a.endTime);
        if (!date || !startTime || !endTime) return;
        send('PUT', a, { date, startTime, endTime, clientId: a.clientId, stylistId: a.stylistId });
    }
    //cancel will ask for confirmation
    function cancel(a) {
        if (window.confirm('Cancel this appointment?')) send('DELETE', a);
    }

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
                                {canManage && <th>Actions</th>}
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
                                    {canManage && (
                                    <td>
                                            <button className="btn-outline" onClick={() => edit(a)}>Edit</button>
                                            <button className="btn-outline" onClick={() => cancel(a)}>Cancel</button>
                                        </td>
                                    )}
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
