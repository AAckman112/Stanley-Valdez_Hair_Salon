import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './StylistDashboard.css'
import Navbar from '../components/Navbar'

function StylistDashboard() {
    return(
    <body>
        <Navbar />
        <main>

            {/* L Col */}
            <div>

                <h1>Welcome back, Stylist</h1>
                <p>View details, manage appointments, or adjust your preferences.</p>

                {/* Appointment card */}
                <section className="appointment-card">
                    <div>
                        <span>Status</span>
                        <span>Reservation #</span>
                    </div>

                    <h2>Appointment</h2>

                    <div>
                        <span>Date and time</span>
                        <span>Estimated duration</span>
                    </div>

                    <div className="appointment-stylist">
                        <p>Client Name</p>
                        <p>Client Contact</p>
                        <p>Client Preferences</p>
                    </div>

                    <div>
                        <a href="#" className="btn-light">Reschedule</a>
                        <a href="#" className="btn-text">Cancel</a>
                    </div>
                </section>

                {/* History */}
                <section>
                    <h2>History</h2>
                    <p>Your past appointments.</p>

                    <table>
                        <thead>
                            <tr>
                                <th>Date &amp; Time</th>
                                <th>Services</th>
                                <th>Client</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Date</td>
                                <td>Service</td>
                                <td>Client</td>
                                <td><a href="#">Rebook</a></td>
                            </tr>
                            <tr>
                                <td>Date</td>
                                <td>Service</td>
                                <td>Client</td>
                                <td><a href="#">Rebook</a></td>
                            </tr>
                            <tr>
                                <td>Date</td>
                                <td>Services</td>
                                <td>Client</td>
                                <td><a href="#">Rebook</a></td>
                            </tr>
                        </tbody>
                    </table>
                </section>

            </div>
        </main>


        <footer>
            <p>&copy; 2026 Stanley Valdez Salon.</p>
            <nav>
                <a href="#">Overview</a>
                <a href="#">Appointments</a>
                <a href="#">Careers</a>
                <a href="#">Sign Out</a>
            </nav>
        </footer>

    </body>
    )
}

export default StylistDashboard;
