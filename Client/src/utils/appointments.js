// shared helpers for pages that show appointments

// reads the logged in user's info (userId, username, role) out of the saved login token
export function getTokenInfo() {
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

// every request goes through here so the login token is added in one place
export async function api(url, options = {}) {
    const token = localStorage.getItem('authToken');
    let response;
    try {
        response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });
    } catch {
        throw new Error('Could not reach the server. Please try again.');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.message || data.error || 'Something went wrong.');
    }
    return data;
}

// loads the user's appointments (the server picks which ones based on their role)
// plus the user list, which is only used to show names
export async function loadAppointments(userId) {
    const [appointments, users] = await Promise.all([
        api(`/api/appointments/${userId}`),
        api('/api/users').catch(() => []), // names are nice to have; the list still works without them
    ]);
    return {
        appointments: Array.isArray(appointments) ? appointments : [],
        users: Array.isArray(users) ? users : [],
    };
}

// the server stores the date as midnight UTC, so read it back as "YYYY-MM-DD" in UTC
function dayOf(appointment) {
    return new Date(appointment.date).toISOString().slice(0, 10);
}

// the moment an appointment starts, in the user's own time zone
export function startOf(appointment) {
    return new Date(`${dayOf(appointment)}T${appointment.startTime}`);
}

// only appointments that haven't started yet, soonest first
export function upcomingOnly(appointments) {
    const now = new Date();
    return appointments
        .filter((a) => startOf(a) >= now)
        .sort((a, b) => startOf(a) - startOf(b));
}

// "2026-12-20" -> "Sun, Dec 20, 2026"
export function formatDate(appointment) {
    return new Date(`${dayOf(appointment)}T00:00`).toLocaleDateString(undefined, {
        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    });
}

// "14:30" -> "2:30 PM"
export function formatTime(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

// "10:00" to "11:30" -> "1 hr 30 min"
export function formatDuration(startTime, endTime) {
    const toMinutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    const total = toMinutes(endTime) - toMinutes(startTime);
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    return [hours && `${hours} hr`, minutes && `${minutes} min`].filter(Boolean).join(' ') || '0 min';
}

// looks up a user's name by id, falling back to their username or id
export function nameOf(users, id) {
    const user = users.find((u) => u.id === id);
    if (!user) return `User #${id}`;
    return [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username;
}
