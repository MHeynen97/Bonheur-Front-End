import EditComponent from "../../components/editComponent/EditComponent.jsx";
import signature from "../../assets/signature-willemijn.svg"
import willemijn from "../../assets/willemijn.jpg"
import "./HomePage.css"

function HomePage() {
    return (
        <>
            <section className="home-images">
                <img src={signature} className="home-banner-signature-image" alt="signature willemijn"/>
                <img src={willemijn} className="home-banner-willemijn-image" alt="willemijn"/>
            </section>
            <section className="home-banner-content">
                <blockquote className="home-quote">
                    <EditComponent element="Quote" as="blockquote"/>
                </blockquote>
                <div className="home-seasonal">
                    <EditComponent element="Home tekst seasonal" as="section"/>
                </div>
            </section>

            <section className="over-section">
                <h2>Stylist met een winkel</h2>
                <p>
                    Als interieur decorateur neem ik u graag persoonlijk mee op ontdekkingsreis...
                </p>
            </section>

            <section className="merken-section">
                <h2>Sterke merken</h2>
                <p>
                    Merken zijn net mensen. Elk een eigen signatuur...
                </p>
            </section>
        </>
    );
}

export default HomePage;