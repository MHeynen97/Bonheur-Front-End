import './BrandCardComponent.css'
import {useNavigate} from 'react-router-dom';

export default function BrandCardComponent({brand}) {
    const navigate = useNavigate();
    const id = brand.merkId;
    const image = brand.logo;

    return (
        <div className="brandCard" onClick={() => navigate(`/merken/${id}`)}>
            <img className="brand-logo" src={image} alt="merkLogoTest"/>
            <br/>
            <p>
                {brand.merkNaam}
            </p>
        </div>
    )
}