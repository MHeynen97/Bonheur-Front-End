import './BrandCardComponent.css'
import {useNavigate} from 'react-router-dom';
import merkTest from '../../assets/merk-test.png';

export default function BrandCardComponent({brand}){
    const navigate = useNavigate();
    const id = brand.merkId;

    return (
        <div className="brandCard" onClick={() => navigate(`/merken/${id}`)}>
            <img src={merkTest} alt="merkLogoTest" />
            <br/>
            <p>
                {brand.merkNaam}
            </p>
        </div>
    )
}