import './BrandCardComponent.css'
import {useNavigate} from 'react-router-dom';
import merkTest from '../../assets/merk-test.png';
export default function BrandCardComponent(){
    const navigate = useNavigate();
    const id = 123;
    const name = 'test';

    return (
        <div className="brandCard" onClick={() => navigate(`/merken/${id}`)}>
            <img src={merkTest} alt="merkLogoTest" />
            <br/>
            <p>
                <h2>{name}</h2>
            </p>
        </div>
    )
}