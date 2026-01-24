import {useNavigate} from 'react-router-dom';

export default function BrandCardComponent(){
    const navigate = useNavigate();
    const id = 123;
    const name = 'test';

    return (
        <div className="brandCardContainer" onClick={() => navigate(`/merken/${id}`)}>
            {/*<img src={imageUrl} alt={name} />*/}
            <h2>{name}</h2>
        </div>
    )
}