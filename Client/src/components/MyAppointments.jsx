import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    getTokenInfo, loadAppointments, upcomingOnly, startOf,
    formatDate, formatTime, nameOf as lookupName,
} from '../utils/appointments.js'

// the appointment sections on the client and stylist dashboards:
// an "Up next" card and a history table of past appointments
function MyAppointments() {
    const navigate = useNavigate();
    const tokenInfo = getTokenInfo();
    const role = (tokenInfo?.role || '').toLowerCase();

    const [appointments, setAppointments] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // loads the appointments (the server picks which ones based on the user's role)
    // and the user list (for names) when the dashboard opens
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

    if (!tokenInfo) return null;
    if (loading) return <p>Loading appointments...</p>;
    if (error) return <p className="form-message error">{error}</p>;

    const nameOf = (id) => lookupName(users, id);

    // stylists don't need a stylist column and clients don't need a client column
    const showStylist = role !== 'stylist';
    const showClient = role !== 'client';

    const now = new Date();
    const upcoming = upcomingOnly(appointments);
    const past = appointments
        .filter((a) => startOf(a) < now)
        .sort((a, b) => startOf(b) - startOf(a)); // most recent first
    const next = upcoming[0];

    // the table of appointments
    function appointmentTable(list, emptyText) {
        if (list.length === 0) return <p>{emptyText}</p>;
        return (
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
                    {list.map((a) => (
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
        );
    }

    return (
        <>
            {/* the very next appointment, highlighted */}
            {next ? (
                <section className="appointment-card">
                    <div>
                        <span>Up next</span>
                        <span> · Reservation #{next.id}</span>
                    </div>
                    <h2>{formatDate(next)}</h2>
                    <p>{formatTime(next.startTime)} – {formatTime(next.endTime)}</p>
                    <div className="appointment-stylist">
                        {showStylist && <p>Stylist: {nameOf(next.stylistId)}</p>}
                        {showClient && <p>Client: {nameOf(next.clientId)}</p>}
                    </div>
                </section>
            ) : (
                <section className="card">
                    <h2>No upcoming appointments</h2>
                    <p>Nothing is on the books yet.</p>
                    <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); navigate('/book'); }}>
                        Book an appointment
                    </a>
                </section>
            )}

            <section>
                <h2>History</h2>
                {appointmentTable(past, 'No past appointments.')}
            </section>
        </>
    );
}

export default MyAppointments;
