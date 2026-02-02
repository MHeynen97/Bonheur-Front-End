import './searchbarComponent.css';
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";


export default function SearchBarComponent() {
    const[foundBrand, setFoundBrand] = useState([]);

    useEffect(() => {
        async function fetchData(searchInput) {
            try {
                const result = await axios.get(
                    "https://novi-backend-api-wgsgz.ondigitalocean.app/api/merken?merkNaam={searchInput}",
                    {
                        headers: {
                            "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                        },
                    });
                console.log(result.data);
                setFoundBrand(result.data);
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, []);

    function onClick() {
        console.log("clicked");
    }

    return (
        <>
            <div className="searchbarComponent">
                <form className="searchbarComponentForm" onSubmit={onClick}>
                    <input type="text" placeholder=" merknaam" />
                    <button type="submit">Zoek</button>
                </form>
            </div>
        </>
    )
}