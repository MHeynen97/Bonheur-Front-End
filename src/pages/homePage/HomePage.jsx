import EditableContent from "../../components/editableContent/EditableContent.jsx";

function HomePage() {
    return (
        <>
            <EditableContent element="homeTextSeasonal" as="section" />
            <EditableContent element="quote" as="blockquote" />

            <h2>Stylist met een winkel</h2>
            <section>
                Als interieur decorateur neem ik u graag persoonlijk mee op ontdekkingsreis...
            </section>

            <h2>Sterke merken</h2>
            <section>
                Merken zijn net mensen. Elk een eigen signatuur...
            </section>

            <div className="brand-card-container"></div>
        </>
    );
}

export default HomePage;