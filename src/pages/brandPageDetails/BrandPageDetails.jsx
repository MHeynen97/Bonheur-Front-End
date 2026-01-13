import {useParams} from "react-router-dom";

function BrandPageDetails() {

    const{ id} = useParams();

    return (
        <>
            <h1>"Naam {id}"</h1>
        </>
    )
}

export default BrandPageDetails;