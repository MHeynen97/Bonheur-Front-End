import "./Navigation.css";
import React, {useContext} from "react";
import {NavLink, useNavigate} from "react-router-dom";
import {AuthContext} from "../../context/AuthContext.jsx";

export default function Navigation() {
    const {isAuth, logout} = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div className="navigation">
            <ul className="navbar-nav">
                <li>
                    <NavLink
                        to="/"
                        className={({isActive}) =>
                            isActive ? "active-link" : "default-link"
                        }
                    >
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/merken"
                        className={({isActive}) =>
                            isActive ? "active-link" : "default-link"
                        }
                    >
                        Merken
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact">
                        Contact
                    </NavLink>
                </li>
            </ul>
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
        </div>
    );
}