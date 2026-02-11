import "./Navigation.css";
import React, {useContext} from "react";
import {NavLink, useNavigate} from "react-router-dom";
import Hamburger from "../hamburgerComponent/Hamburger.jsx";
import SocialsComponent from "../socialsComponent/SocialsComponent.jsx";
import {AuthContext} from "../../context/AuthContext.jsx";

export default function Navigation() {
    const {isAuth, logout} = useContext(AuthContext);
    const navigate = useNavigate();
    const [hamburgerOpen, setHamburgerOpen] = React.useState(false);

    return (
        <div className="navigation">
            <button
                className="hamburger"
                onClick={() => setHamburgerOpen(prev => !prev)}
                aria-label="Menu"
                type="button"
            >
                <Hamburger/>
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
                    </ul>
                </li>

                <li>
                    <p>Volg ons op:</p>
                    <SocialsComponent/>
                </li>
                {isAuth ? (
                    <button
                        type="button"
                        className="auth-button logout"
                        onClick={logout}
                    >
                        Log uit
                    </button>
                ) : (
                    <button
                        type="button"
                        className="auth-button login"
                        onClick={() => navigate('/signin')}
                    >
                        Log in
                    </button>
                )}
            </ul>
        </div>
    );
}