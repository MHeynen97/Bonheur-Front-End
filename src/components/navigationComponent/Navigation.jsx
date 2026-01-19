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
            <div className="Hamburger" onClick={toggleHamburger}>
                <Hamburger />
            </div>
            <div>
                volg ons op:
                <ul>
                    <li>
                        <img src={insta} alt="volg ons op instagram" />
                    </li>
                    <li>
                        <img src={facebook} alt="volg ons op facebook" />
                    </li>
                    <li>
                        <img src={pinterest} alt="volg ons op pinterest" />
                    </li>
                    <li>
                        <img src={whatsapp} alt="contact ons op facebook" />
                    </li>

                </ul>
            </div>
        </div>
    )
}