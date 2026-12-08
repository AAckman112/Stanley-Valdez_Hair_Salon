import Navbar from '../components/Navbar.jsx'
import front from '../assets/front.jpg'
import layering from '../assets/layering.jpg'
import lizard from '../assets/lizard.jpg'
import man from '../assets/man.jpg'
import mohok from '../assets/mohok.jpg'
import './Styles.css'


function Gallery() {

    return (
    <>
        <Navbar />
        <main>
            <div>
                <h1>Welcome to our gallery! Here you can view some of our latest hairstyles and services.</h1>

                <section className="gallery-item">
                    <img src={front} alt="Front View" />
                    <p>Why choose between a bold bob and a fresh shave when you can have both? Our Front Forward cut keeps every bit of the drama up front: a razor-sharp fringe and a candy-colored sunset of pink, coral and yellow, finished with a sleek, smooth crown that turns heads from every angle. Our stylists blend every shade by hand and shape each strand with precision. It's fearless, it's vibrant, and it's waiting for you. Book your Front Forward today and let your hair do the talking.</p>
                </section>

                <section className="gallery-item">
                    <img src={layering} alt="Layering" />
                    <p>Other salons promise layers. We deliver them, five perfectly measured tiers, each one cut ruler-straight, stacked like a staircase to style. Our signature Layer Cake technique gives you dimension you can actually count, all set off by a gorgeous honey-to-chocolate ombré. No more guessing where one layer ends and the next begins. Long hair has never looked so architectural. Treat yourself to a slice. Book your Layer Cake today!</p>
                </section>

                <section className="gallery-item">
                    <img src={lizard} alt="Lizard" />
                    <p>Some people get a haircut. Legends get a lizard. Our Lizard Hawk pairs a spiky, towering mohawk and a flowing business-in-the-back mullet with a full-size lizard expertly carved across the side of your head, tail to toes. Every scale of detail is clipped freehand by our artists, so no two lizards are ever the same. It's cold-blooded confidence, warm-hearted service. Ready to bring out your inner reptile? Book your Lizard Hawk now.</p>
                </section>

                <section className="gallery-item">
                    <img src={man} alt="Man" />
                    <p>Why have one face when you can have two? Our Back-of-the-Head Gentleman gives you a second, ultra-cool face, sculpted right into the back of your head: shades, goatee and all. Your friends behind you will never know if you're coming or going. Our barbers sculpt every eyebrow, nostril and whisker with surgical precision, so your second face is always looking its sharpest. Double the face, double the style. Book yours today and never have a bad side again.</p>
                </section>

                <section className="gallery-item">
                    <img src={mohok} alt="Mohok" />
                    <p>Go big or go home, and with our Skyscraper Mohawk, you'll go big. A full foot of fearless, gravity-defying hair fans out from crown to sky, swept to perfection and locked in place to survive wind, rain and low doorways. Our stylists build every inch by hand for maximum height and flawless shape. Reach new heights in personal style and walk out taller than you walked in. Book your Skyscraper Mohawk today. The sky's the limit!</p>
                </section>
            </div>
        </main>
    </>
    )
}

export default Gallery;
