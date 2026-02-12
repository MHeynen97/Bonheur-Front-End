import EditComponent from "../../components/editComponent/EditComponent.jsx";
import signature from "../../assets/signature-willemijn.svg"
import willemijn from "../../assets/willemijn.jpg"
import "./HomePage.css"

function HomePage() {
    return (<>

        <section className="home-images">
            <div className="home-col home-col--big">
                <EditComponent element="Home - Afbeelding groot" as="div" type="afbeelding" />

                <div className="home-overlap-small">
                    <EditComponent element="Home - Afbeelding klein" as="div" type="afbeelding" />
                </div>
            </div>

            <div className="home-col home-col--fixed">

            </div>

            <div className="home-col home-col--fixed">
                <img
                    src={signature}
                    className="home-banner-signature-image"
                    alt="signature willemijn"
                />
                <img
                    src={willemijn}
                    className="home-banner-willemijn-image"
                    alt="willemijn"
                />
            </div>
        </section>

        <section className="home-banner-content">
            <blockquote className="home-quote">
                <EditComponent element="Quote" as="div" type="text" />
            </blockquote>
            <div className="home-seasonal">
                <EditComponent element="Home - tekst seasonal" as="div" type="text" />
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
    </>);
}

export default HomePage;