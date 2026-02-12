import EditComponent from "../../components/editComponent/EditComponent.jsx";
import signature from "../../assets/signature-willemijn.svg"
import willemijn from "../../assets/willemijn.jpg"
import "./HomePage.css"

function HomePage() {
    return (<>

        <section className="home-images">
            <div className="home-col home-col--big">
                <EditComponent element="Home - Afbeelding groot" as="div" type="afbeelding"/>

                <div className="home-overlap-small">
                    <EditComponent element="Home - Afbeelding klein" as="div" type="afbeelding"/>
                </div>
            </div>

            {/*voor spacing*/}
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
                <EditComponent element="Quote" as="div" type="text"/>
            </blockquote>
            <div className="home-seasonal">
                <EditComponent element="Home - tekst seasonal" as="div" type="text"/>
            </div>
        </section>

        <section className="over-section">
            <h2>Stylist met een winkel</h2>
            <p>
                Als interieur decorateur neem ik u graag persoonlijk mee op ontdekkingsreis. Samen onderzoeken we hoe uw
                woongeluk eruit ziet. Wat de kracht is van details. De verrassing van contrast in stijlen. Het
                bijzondere effect van harmonieuze dessins. Zodat u bij binnenkomst voelt: ja, dit is míjn woonkamer,
                míjn slaapkamer, míjn keuken. En van niemand anders.
                <br/>
                <br/>
                Ook zakelijk help ik bedrijven hun eigen look and feel te vinden. Een goede eerste indruk van een
                ontvangstruimte, bedrijfspand of kantoor is essentieel: een tweede kans komt er niet. De juiste styling
                onderscheidt uw bedrijf van andere. Het unieke karakter wordt zichtbaar – en dat is goud waard.
                <br/>
                <br/>
                Verras uzelf: maak kennis met onverwachte combinaties van kleuren, vormen en materialen. Ik ben
                doorgewinterd in alle stijlen en merken en zoek telkens nieuwe wegen. Maar altijd met persoonlijke
                aandacht voor uw wensen en ideeën. Mag ik u uitnodigen mee op avontuur te gaan?
            </p>
        </section>

        <section className="willemijn-bonheur-section">
            <h2>Willemijn Bonheur</h2>
            <p>
                In geluk kun je echt wonen. Met meer dan 15 jaar ervaring weet ik wat het geheim is van een sterke
                styling: de juiste details, combinatie van stijlen, en goed kijken naar wat er al staat. Want het hoeft
                niet altijd nieuw en anders. Voor mij geldt: no-nonsense werken, maar met groot gevoel voor de harmonie
                en balans die in elke ruimte zit.
            </p>
        </section>
    </>);
}

export default HomePage;