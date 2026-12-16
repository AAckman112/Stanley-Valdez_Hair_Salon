import Navbar from '../components/Navbar.jsx'
import Andy from '../assets/Andy.jpg'
import Collin from '../assets/Collin.jpg'
import Naya from '../assets/Naya.jpg'
import './Styles.css'


function Stylists() {

    return (
    <>
        <Navbar />
        
            <div>
                <h1>Our Stylists</h1>
                <p>Meet the talented team behind our salon's success. Each stylist brings their own unique flair and expertise to the table, ensuring that every client leaves with a look they love.</p>

                <section className="Stylist-item">
                    <img src={Andy} alt="Andy" className="Stylist-img" />
                    <p>We picked Andy off the street after finding him digging through our dumpster. He has been a okay addition to our team but he is on his last strike. One more warning and he's out.</p>
                </section>

                <section className="Stylist-item">
                    <img src={Naya} alt="Naya" className="Stylist-img" />
                    <p>Naya has a real job and comes to cut hair for fun part time.</p>
                </section>

                <div className="Stylist-item">
                    <img src={Collin} alt="Collin" className="Stylist-img" />
                    <div>
                    <p>
                        Collin is a master of the fade, a wizard with the scissors, and a true artist when it comes to hair. With over 10 years of experience in the industry, Collin has honed his skills to perfection.
                    </p>

                    <ul className="Stylist-list">
                    <li>Has a Womens Study Major</li>
                    </ul>
                    </div>
                </div>
            </div>
        
    </>
    )
}

export default Stylists;
