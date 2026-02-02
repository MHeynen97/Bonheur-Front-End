import {useParams} from "react-router-dom";



function BrandPageDetails() {
    const{ merkNaam} = useParams();

    return (
        <>
            <h1>"{merkNaam}"</h1>
            fetch()
        </>
    )
}

export default BrandPageDetails;