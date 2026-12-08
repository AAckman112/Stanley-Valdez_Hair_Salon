import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import stanPhoto from "../assets/Stan_Trunk.png"
import "./Styles.css"

function Login() {
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage('');

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                setMessage(data.message || 'Login failed. Please try again.');
                return;
            }

            localStorage.setItem("authToken", data.token);
            localStorage.setItem("userRole", data.role);
            sessionStorage.setItem("authToken", data.token);
            sessionStorage.setItem("userRole", data.role);

            switch ((data.role || '').toLowerCase()) {
                case 'admin':
                    navigate('/admin');
                    break;
                case 'stylist':
                    navigate('/stylist');
                    break;
                case 'client':
                    navigate('/client');
                    break;
                default:
                    setMessage('Your account has no recognized role.');
                    break;
            }
        } catch (error) {
            console.error(error);
            setMessage('Could not reach the server. Please try again.');
        }
    }

    return (
    <>
        <header>
            <strong>Stanley Valdez Salon</strong>
        </header>

        <main>
            <div>
                <form className="form-card" id="login-form" onSubmit={handleSubmit}>
                    <h1>Welcome back</h1>
                    <p>Sign in to manage your reservations, salon profile, and preferred stylist settings.</p>

                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <input id="username" type="text" placeholder="Enter your username" autoComplete="username" />
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <div className="password-row">
                            <input id="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" />
                            <button type="button" className="btn-light" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <p id="login-message" className="form-message error" role="status">{message}</p>
                    <button className="btn-primary" type="submit">Sign in</button>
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

export default Login;
