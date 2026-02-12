import './searchbarComponent.css';
import axios from "axios";
import {useState} from "react";

export default function SearchBarComponent({onResult, onClear}) {
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        const url =
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/merken?merkNaam=${encodeURIComponent(searchQuery)}`;

        try {
            const response = await axios.get(
                url,
                {
                    headers: {
                        "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                    },
                });
            const merk = response.data?.[0];

            if (!merk) {
                setError(`${searchQuery} bestaat niet. Probeer het opnieuw.`);
                onResult?.(null);
                return;
            }
            onResult?.(merk);
        } catch (error) {
            console.log(error);
            setError(`${searchQuery} bestaat niet. Probeer het opnieuw.`);
            onResult?.(null);
        }
    }

    return (
        <div className="search-bar-container">
            <div className="searchbarComponent">
                <form className="searchbarComponentForm" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="query"
                        id="query-field"
                        placeholder=" merknaam"
                        value={searchQuery}
                        onChange={(event) => {
                            const value = event.target.value;
                            setSearchQuery(value); //set het ingevulde waarde naar de searchquery const

                            // als het veld leeg is toon alle merken
                            if (value.trim() === '') {
                                setError('');
                                onClear?.(); // zet selectedBrand in BrandPage terug naar null
                            }
                        }}
                    />
                    <button type="submit" disabled={searchQuery.trim() === ''}>Zoek</button>
                </form>
            </div>
            <div className="error-container">
                {error && <span id="error-message">{error}</span>}
            </div>
        </div>
    )
}