import "./Navigation.css";
import React from "react";
import { NavLink } from "react-router-dom";
import Hamburger from "../hamburgerComponent/Hamburger.jsx";
import SocialsComponent from "../socialsComponent/SocialsComponent.jsx";

export default function Navigation() {
    const [hamburgerOpen, setHamburgerOpen] = React.useState(false);

    return (
        <div className="navigation">
            <button
                className="hamburger"
                onClick={() => setHamburgerOpen(prev => !prev)}
                aria-label="Menu"
                type="button"
            >
                <Hamburger />
            </button>

            <ul className={`hamburgerList ${hamburgerOpen ? "is-open" : "is-closed"}`}>
                <li>
                    <ul className="navList">
                        <li>
                            <NavLink to="/contact" onClick={() => setHamburgerOpen(false)}>
                                Contact
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" onClick={() => setHamburgerOpen(false)}>
                                Over ons
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/signin" onClick={() => setHamburgerOpen(false)}>
                                Login
                            </NavLink>
                        </li>
                    </ul>
                </li>

                <li>
                    <p>Volg ons op:</p>
                    <SocialsComponent />
                </li>
            </ul>
        </div>
    );
}