import insta from "../../assets/instagram-logo.png";
import facebook from "../../assets/facebook-logo.png";
import pinterest from "../../assets/pinterest-logo.png";
import "./SocialsComponent.css"

export default function SocialsComponent() {
    return (
        <ul className="socialList">
            <li className="socialElement">
                <a
                    href="https://www.instagram.com/willemijnbonheur/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                >
                    <img className="socialMedia" src={insta} alt="Instagram" />
                </a>
            </li>

            <li className="socialElement">
                <a
                    href="https://www.facebook.com/WILLEMIJNBONHEUR/about/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                >
                    <img className="socialMedia" src={facebook} alt="Facebook" />
                </a>
            </li>

            <li className="socialElement">
                <a
                    href="https://www.pinterest.com/bonheurshop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                >
                    <img className="socialMedia" src={pinterest} alt="Pinterest" />
                </a>
            </li>
        </ul>
    );
}