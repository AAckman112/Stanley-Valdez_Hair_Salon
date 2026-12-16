import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { getTokenInfo, api } from '../utils/appointments.js'
import stanPhoto from '../assets/Stan_Trunk.png'
import './Styles.css'

// lets the logged in user (admin, stylist or client) change their own password
function ChangePassword() {
    const tokenInfo = getTokenInfo();

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPasswords, setShowPasswords] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // anyone who isn't logged in is sent back to the login page
    if (!tokenInfo) return <Navigate to="/" replace />;

    function fail(text) {
        setIsError(true);
        setMessage(text);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (!currentPassword || !newPassword || !confirmPassword) {
            return fail('Please fill in all three fields.');
        }
        if (newPassword !== confirmPassword) {
            return fail('The new passwords do not match.');
        }
        if (newPassword === currentPassword) {
            return fail('Your new password must be different from your current one.');
        }

        setSubmitting(true);
        try {
            await api(`/api/users/${tokenInfo.userId}/change-password`, {
                method: 'PUT',
                body: JSON.stringify({ currentPassword, newPassword }),
            });
            setIsError(false);
            setMessage('Your password was changed. Use your new password next time you sign in.');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (err) {
            fail(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    const type = showPasswords ? 'text' : 'password';

    return (
    <>
        <Navbar />

        <main>
            <div>
                <form className="form-card" id="password-form" onSubmit={handleSubmit}>
                    <h1>Change your password</h1>
                    <p>Enter your current password, then choose a new one.</p>

                    <div className="field">
                        <label htmlFor="currentPassword">Current password</label>
                        <input id="currentPassword" type={type} autoComplete="current-password"
                            value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                    </div>

                    <div className="field">
                        <label htmlFor="newPassword">New password</label>
                        <input id="newPassword" type={type} autoComplete="new-password"
                            value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                    </div>

                    <div className="field">
                        <label htmlFor="confirmPassword">Confirm new password</label>
                        <div className="password-row">
                            <input id="confirmPassword" type={type} autoComplete="new-password"
                                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                            <button type="button" className="btn-light" onClick={() => setShowPasswords(!showPasswords)}>
                                {showPasswords ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <p id="password-message" role="status" className={`form-message ${isError ? 'error' : 'success'}`}>{message}</p>
                    <button className="btn-primary" type="submit" disabled={submitting}>
                        {submitting ? 'Saving...' : 'Change password'}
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
    </>
    );
}

export default ChangePassword;
