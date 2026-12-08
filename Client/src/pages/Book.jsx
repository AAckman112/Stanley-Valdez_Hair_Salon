import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from "../components/Navbar.jsx"
import stanPhoto from "../assets/Stan_Trunk.png"
import "./Styles.css"

// reads the logged in user's info (userId, username, role) out of the saved login token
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

// how long an appointment can be, in minutes; used to work out the end time
const DURATIONS = [
    { minutes: 30, label: '30 minutes' },
    { minutes: 45, label: '45 minutes' },
    { minutes: 60, label: '1 hour' },
    { minutes: 90, label: '1 hour 30 minutes' },
    { minutes: 120, label: '2 hours' },
];

// adds minutes to a "HH:MM" time and returns the new "HH:MM" time
// (returns null if the appointment would run past midnight)
function addMinutes(time, minutes) {
    const [hours, mins] = time.split(':').map(Number);
    const total = hours * 60 + mins + minutes;
    if (total >= 24 * 60) return null;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// today's date as "YYYY-MM-DD", so the date picker can't go into the past
function today() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function Book() {
    const tokenInfo = getTokenInfo();
    // admins and stylists book on behalf of a client, so they also pick who the appointment is for
    const role = (tokenInfo?.role || '').toLowerCase();
    const picksClient = role === 'admin' || role === 'stylist';
    // stylists usually book into their own chair, so they start out picked as the stylist
    const defaultStylistId = role === 'stylist' && tokenInfo ? String(tokenInfo.userId) : '';

    const [stylists, setStylists] = useState([]);
    const [clients, setClients] = useState([]);
    const [stylistId, setStylistId] = useState(defaultStylistId);
    const [clientId, setClientId] = useState('');
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [duration, setDuration] = useState(60);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // every request goes through here so the login token is added in one place
    async function api(url, options = {}) {
        const token = localStorage.getItem('authToken');
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.message || data.error || 'Something went wrong.');
        }
        return data;
    }

    // loads the stylists (and, for admins, the clients) for the dropdowns when the page opens
    useEffect(() => {
        if (!tokenInfo) return;
        const withRole = (users, role) => users.filter((u) => (u.role || '').toLowerCase() === role);
        api('/api/users')
            .then((users) => {
                setStylists(withRole(users, 'stylist'));
                setClients(withRole(users, 'client'));
            })
            .catch(() => {
                setIsError(true);
                setMessage(picksClient
                    ? 'Could not load the lists of stylists and clients. Please refresh the page.'
                    : 'Could not load the list of stylists. Please refresh the page.');
            });
    }, []);

    // anyone who isn't logged in is sent back to the login page
    if (!tokenInfo) return <Navigate to="/" replace />;

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (picksClient && !clientId) {
            setIsError(true);
            setMessage('Please choose the client this appointment is for.');
            return;
        }

        if (!stylistId || !date || !startTime) {
            setIsError(true);
            setMessage('Please choose a stylist, a date and a start time.');
            return;
        }

        const endTime = addMinutes(startTime, Number(duration));
        if (!endTime) {
            setIsError(true);
            setMessage('That appointment would run past midnight. Please pick an earlier time.');
            return;
        }

        setSubmitting(true);
        try {
            await api('/api/appointments', {
                method: 'POST',
                body: JSON.stringify({
                    date,
                    startTime,
                    endTime,
                    // admins and stylists book for the client they picked; clients book for themselves
                    clientId: picksClient ? Number(clientId) : tokenInfo.userId,
                    stylistId: Number(stylistId),
                }),
            });

            const stylist = stylists.find((s) => s.id === Number(stylistId));
            const stylistName = stylist ? `${stylist.firstName || stylist.username}` : 'your stylist';
            if (picksClient) {
                const client = clients.find((c) => c.id === Number(clientId));
                const clientName = client ? `${client.firstName || client.username}` : 'The client';
                setMessage(`${clientName} is booked with ${stylistName} on ${date} from ${startTime} to ${endTime}.`);
            } else {
                setMessage(`You're booked with ${stylistName} on ${date} from ${startTime} to ${endTime}.`);
            }
            setClientId('');
            setStylistId(defaultStylistId);
            setDate('');
            setStartTime('');
            setDuration(60);
        } catch (error) {
            setIsError(true);
            setMessage(error.message === 'Failed to fetch'
                ? 'Could not reach the server. Please try again.'
                : error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
    <>
        <Navbar />

        <main>
            <div>
                <form className="form-card" id="booking-form" onSubmit={handleSubmit}>
                    <h1>Book an appointment</h1>
                    <p>Pick your stylist, a day and a time, and we'll save your chair.</p>

                    {picksClient && (
                        <div className="field">
                            <label htmlFor="client">Client</label>
                            <select id="client" value={clientId} onChange={(e) => setClientId(e.target.value)}>
                                <option value="">Choose a client</option>
                                {clients.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {[c.firstName, c.lastName].filter(Boolean).join(' ') || c.username}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="field">
                        <label htmlFor="stylist">Stylist</label>
                        <select id="stylist" value={stylistId} onChange={(e) => setStylistId(e.target.value)}>
                            <option value="">Choose a stylist</option>
                            {stylists.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {[s.firstName, s.lastName].filter(Boolean).join(' ') || s.username}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="field">
                        <label htmlFor="date">Date</label>
                        <input id="date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>

                    <div className="field">
                        <label htmlFor="startTime">Start time</label>
                        <input id="startTime" type="time" step="900" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                    </div>

                    <div className="field">
                        <label htmlFor="duration">Length</label>
                        <select id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
                            {DURATIONS.map((d) => (
                                <option key={d.minutes} value={d.minutes}>{d.label}</option>
                            ))}
                        </select>
                    </div>

                    <p id="booking-message" role="status" className={`form-message ${isError ? 'error' : 'success'}`}>{message}</p>
                    <button className="btn-primary" type="submit" disabled={submitting}>
                        {submitting ? 'Booking...' : 'Book appointment'}
                    </button>
                </form>
            </div>

            <aside>
                <div className="quote-card">
                    <img src={stanPhoto} alt="Stanley Valdez" />
                    <p>“I just work here.”</p>
                    <span>Stanley Valdez, Creative Director</span>
                </div>
            </aside>
        </main>

        <footer>
            <p>&copy; 2026 Stanley Valdez Salon.</p>
            <nav>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Use</a>
            </nav>
        </footer>
    </>
    );
}

export default Book;
