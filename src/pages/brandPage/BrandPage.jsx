import './BrandPage.css'
import BrandCardComponent from "../../components/brandCardComponent/BrandCardComponent.jsx";
import SearchBarComponent from "../../components/searchbarComponent/SearchbarComponent.jsx";
import axios from "axios";
import {useEffect, useState} from "react";


function BrandPage() {
    const [brands, setBrands] = useState([]);
    const [error, setLoading] = useState(false);

    useEffect(() => {
        async function fetchBrands(){
            setLoading(false);
            try{
                const result = await axios.get(
                    "https://novi-backend-api-wgsgz.ondigitalocean.app/api/merken",

                    {
                        headers: {
                            "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                        },
                });
                console.log(result.data);
                setBrands(result.data);
            }
            catch(error){
                console.log(error);
                setLoading(true);
            }
        }
        fetchBrands();
    }, []);


    return (
        <section className="brandpage-section outer-content-container">
            <div className="inner-brandpage-container">
                <h1>Merken</h1>

                <div className="search-bar-container">
                    <SearchBarComponent />
                </div>

                {brands.length > 0 ? (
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
                )}
            </div>
        </section>
    );
}



export default BrandPage;