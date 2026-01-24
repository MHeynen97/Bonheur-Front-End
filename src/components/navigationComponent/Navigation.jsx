import "./Navigation.css"
import insta from "../../assets/instagram-logo.png"
import facebook from "../../assets/facebook-logo.png"
import pinterest from "../../assets/pinterest-logo.png"
import whatsapp from "../../assets/whatsapp-logo.png"
import Hamburger from "../hamburgerComponent/Hamburger.jsx";
import React from "react";

export default function Navigation() {
    const [hamburgerOpen, setHamburgerOpen] = React.useState(false);
    const toggleHamburger = () => {
        setHamburgerOpen(!hamburgerOpen);
    }

    return (
        <div>
            <div className="hamburger" onClick={toggleHamburger}>
                <Hamburger />
            </div>
            <div>
                <ul className={`hamburgerList ${hamburgerOpen ? "is-open" : "is-closed"}`}>
                    <ul className='navList'>
                       <li>Merken</li>
                       <li> Plattegrond</li>
                        <li>Over ons</li>
                        <li>Contact</li>
                    </ul>
                    <p>volg ons op:</p>
                    <li className="socialElement">
                        <img src={insta} alt="volg ons op instagram" />
                    </li>
                    <li className="socialElement">
                        <img src={facebook} alt="volg ons op facebook" />
                    </li>
                    <li className="socialElement">
                        <img src={pinterest} alt="volg ons op pinterest" />
                    </li>
                    <li className="socialElement">
                        <img src={whatsapp} alt="contact ons op facebook" />
                    </li>
                </ul>
            </div>
        </div>
    )
}