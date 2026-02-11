import EditComponent from "../../components/editComponent/EditComponent.jsx";
import "./HomePage.css"

function HomePage() {
    return (
        <>
            {/*afbeeldingen toevoegen*/}
            <section className="home-banner-content">
                <blockquote className="home-quote">
                    <EditComponent element="Quote" as="blockquote" />
                </blockquote>
                <div className="home-seasonal">
                    <EditComponent element="Home tekst seasonal" as="section" />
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