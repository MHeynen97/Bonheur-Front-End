import './BrandCardComponent.css'
import {Link} from 'react-router-dom';

export default function BrandCardComponent({brand}) {
    const id = brand.id;
    const image = brand.logo;
    const naam = brand.merkNaam;

    return (
        <Link to={`/merken/${id}`}
              state = {{brand}}
              className="brandCard brandCard--link"
        >
            <img
                className="brand-logo"
                src={image}
                alt={`${naam} logo`}
            />
            <p>
                {naam}
            </p>
        </Link>
    );
}