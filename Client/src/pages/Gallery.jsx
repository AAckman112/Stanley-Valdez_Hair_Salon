import { useNavigate, Navigate } from 'react-router-dom'
import './Appointments.css'
import Navbar from '../components/Navbar.jsx'
import front from '../assets/front.jpg'


function Gallery() {

    return (
    <>
        <Navbar />
        <main>
            <h1>Gallery</h1>
            <p>This is the gallery page.</p>
            <div>
                <img src={front} alt="Front View" />
                <a>Our front forward styles provide a modern and stylish look for any occasion.</a>
            </div>
        </main>
    </>
    )
}

export default Gallery;
