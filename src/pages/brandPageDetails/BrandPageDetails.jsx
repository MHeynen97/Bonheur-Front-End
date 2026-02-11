import { useLocation, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBrandById } from "../../helper/getBrandById.js";
import "./BrandPageDetails.css"

function BrandPageDetails() {
    const {id} = useParams();
    const location = useLocation();

    // Check of er een brand mee komt vanuit card.
    const [brand, setBrand] = useState(location.state?.brand ?? null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        // Als brand al aanwezig is (via state), niet nogmaals ophalen
        if (brand) return;

        let cancelled = false;

        async function fetchBrand() {
            setLoading(true);
            setError("");

            try {
                const data = await getBrandById(id);

                if (cancelled) return;

                if (!data) {
                    setError("Merk niet gevonden.");
                    setBrand(null);
                } else {
                    setBrand(data);
                }
            } catch (e) {
                if (!cancelled) {
                    setError("Kon merkdetails niet ophalen.");
                }
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchBrand();

        return () => {
            cancelled = true;
        };
    }, [id, brand]);

    // Fail save checks voor mogelijke null properties
    if (loading) return <p>Bezig met laden…</p>;
    if (error) return <p className="error">{error}</p>;
    if (!brand) return null;

    return (
        <>
            <Link to="/merken" className="return-to-brands">
                ← Terug naar merken
            </Link>

            <section className="merken-header">
                {brand.logo && (
                    <img
                        className="brand-logo"
                        alt={`${brand.merkNaam} logo`}
                        src={brand.logo}
                    />
                )}
                <h1>{brand.merkNaam}</h1>
            </section>

            <section className="merkomschrijving-kort">
                {brand.merkOmschrijvingKort && <p>{brand.merkOmschrijvingKort}</p>}
            </section>

            <section className="merkomschrijving-lang">
                {brand.merkOmschrijving && <p>{brand.merkOmschrijving}</p>}
            </section>
        </>
    );
}

export default BrandPageDetails;