import Home from './pages/homePage/HomePage.jsx';
import Brands from './pages/brandPage/BrandPage.jsx';
import BrandsDetails from './pages/brandPageDetails/BrandPageDetails.jsx';
import Contact from './pages/contactPage/ContactPage.jsx';
import SignIn from './pages/signInPage/SignInPage.jsx';
import Edit from './pages/editPage/EditPage.jsx';
import logo from './assets/LogoTrace_Gold.png';
import {Route, Routes, useNavigate, Navigate} from 'react-router-dom';
import { motion, useScroll, useTransform } from "motion/react";

import logoBanner from './assets/logo-groot.svg';
import './App.css';
import Navigation from "./components/navigationComponent/Navigation.jsx";
import {useContext} from "react";
import {AuthContext} from "./context/AuthContext.jsx";
import SocialsComponent from "./components/socialsComponent/SocialsComponent.jsx";

function App() {
    const navigate = useNavigate();
    const {isAuth} = useContext(AuthContext);

    const { scrollYProgress } = useScroll();

    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -24]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);


    return (
        <>
            <nav className="main-navigation">
                <div className="inner-nav-container">
                    <button
                        onClick={() => navigate("/")}
                        className="main-button"
                        aria-label="Ga naar home"
                    >
                        <img className="logo" src={logoBanner} alt="Logo Bonheur"/>
                    </button>
                    <Navigation/>
                </div>
            </nav>

            <main>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/merken" element={<Brands/>}/>
                    <Route path="/merken/:id" element={<BrandsDetails/>}/>
                    <Route path="/contact" element={<Contact/>}/>
                    <Route path="/signin" element={<SignIn/>}/>
                    <Route path="/edit" element={isAuth ? <Edit/> : <Navigate to={'/signin'}/>}/>
                </Routes>
            </main>
            <footer className="main-footer">
                <li>
                    <p>Volg ons op: <SocialsComponent/></p>
                </li>

                <motion.a className="corner-logo" href="/" aria-label="Home" style={{ rotate, y, scale }}>
                    <img src={logo} alt="Logo" />
                </motion.a>

            </footer>
        </>
    );
}

export default App;