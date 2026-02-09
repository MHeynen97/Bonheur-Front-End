import './searchbarComponent.css';
import axios from "axios";
import {useState} from "react";

export default function SearchBarComponent() {
    const[error, setError] = useState('');
    const[searchQuery, setSearchQuery] = useState('');
    const[merkInfo, setMerkInfo] = useState({});

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        const url =
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/merken?merkNaam=${encodeURIComponent(searchQuery)}`;

        try{
            const response = await axios.get(
                url,
                {
                    headers: {
                        "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                    },
                });
            const merk = response.data;
            console.log(merk);
            setMerkInfo(merk);
            setSearchQuery('');
        }
        catch (error) {
            console.log(error);
            setError(`${searchQuery} bestaat niet. Probeer het opnieuw.`);
        }
    }

    return (
        <>
            <div className="searchbarComponent">
                <form className="searchbarComponentForm" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="query"
                        id="query-field"
                        placeholder=" merknaam"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    <button type="submit">Zoek</button>
                    {error && <span id="error-message">{error}</span>}
                </form>
                {Object.keys(merkInfo).length > 0 &&
                <article className="merkInfo">
                    <span className="merkInfoLabel">
                        Test
                    </span>
                </article>}
            </div>
        </>
    )
}