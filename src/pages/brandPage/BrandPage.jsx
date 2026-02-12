import './BrandPage.css'
import BrandCardComponent from "../../components/brandCardComponent/BrandCardComponent.jsx";
import SearchBarComponent from "../../components/searchbarComponent/SearchbarComponent.jsx";
import axios from "axios";
import {useEffect, useState} from "react";


function BrandPage() {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedBrand, setSelectedBrand] = useState(null);

    useEffect(() => {
        async function fetchBrands() {
            setLoading(true);
            setError('');
            try {
                const result = await axios.get(
                    "https://novi-backend-api-wgsgz.ondigitalocean.app/api/merken",

                    {
                        headers: {
                            "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                        },
                    });
                setBrands(result.data);
            } catch (error) {
                console.log(error);
                setError('Merken ophalen is mislukt.');
            } finally {
                setLoading(false);
            }
        }

        fetchBrands();
    }, []);


    return (
        <section className="brandpage-section outer-content-container">
            <div className="inner-brandpage-container">
                <h1>Merken</h1>

                <blockquote className="merken-quote">
                    Sterke merken - Merken zijn net mensen. Elk een eigen signatuur...
                </blockquote>

                <div className="search-bar-container">
                    <SearchBarComponent
                        onResult={(merk) => setSelectedBrand(merk)}
                        onClear={() => setSelectedBrand(null)}/>
                </div>

                <div>
                    {loading && <p>Bezig met laden...</p>}
                    {error && <p className="error">{error}</p>}
                </div>

                {/*Als er gezocht wordt naar een merk*/}
                {selectedBrand ? (
                    <div className="brandcards-grid">
                        <BrandCardComponent brand={selectedBrand}/>
                    </div>
                ) : (
                    // standaard alle merken tonen
                    brands.length > 0 ? (
                        <div className="brandcards-grid">
                            {brands.map((brand) => (
                                <BrandCardComponent
                                    key={brand.merkId}  // kies een stabiele key
                                    brand={brand}
                                />
                            ))}
                        </div>
                    ) : (
                        <p>Geen merken gevonden.</p>
                    )
                )}
            </div>
        </section>
    );
}


export default BrandPage;