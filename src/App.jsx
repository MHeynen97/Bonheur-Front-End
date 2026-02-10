import Home from './pages/homePage/HomePage.jsx';
import Brands from './pages/brandPage/BrandPage.jsx';
import BrandsDetails from './pages/brandPageDetails/BrandPageDetails.jsx';
import Contact from './pages/contactPage/ContactPage.jsx';
import About from './pages/aboutPage/AboutPage.jsx';
import SignIn from './pages/signInPage/SignInPage.jsx';
import Edit from './pages/editPage/EditPage.jsx';
import {Route, Routes, NavLink, useNavigate, Navigate} from 'react-router-dom';

import logoBanner from './assets/logo-groot.svg';
import './App.css';
import Navigation from "./components/navigationComponent/Navigation.jsx";
//import {useContext} from "react";
import AuthContext from "./context/AuthContext.jsx";

function App() {
    const navigate = useNavigate();
    const {isAuthenticated} =true;

    return (
        <>
            <nav className="main-navigation">
                <div className="inner-nav-container">
                    <button
                        onClick={() => navigate("/")}
                        className="main-button"
                        aria-label="Ga naar home"
                    >
                        <img className="logo" src={logoBanner} alt="Logo Bonheur" />
                    </button>

                    <ul className="navbar-nav">
                        <li>
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive ? "active-link" : "default-link"
                                }
                            >
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/merken"
                                className={({ isActive }) =>
                                    isActive ? "active-link" : "default-link"
                                }
                            >
                                Merken
                            </NavLink>
                        </li>
                    </ul>
                    <Navigation />

                    <SignIn />
                </div>
            </nav>

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/merken" element={<Brands />} />
                    <Route path="/merken/:id" element={<BrandsDetails />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/edit" element={isAuthenticated? <Edit /> : <Navigate to={'/signin'} /> } />
                </Routes>
            </main>
        </>
    );
}

export default App;