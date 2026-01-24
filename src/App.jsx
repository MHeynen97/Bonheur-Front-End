import Home from './pages/homePage/HomePage.jsx'
import Brands from './pages/brandPage/BrandPage.jsx'
import BrandsDetails from './pages/brandPageDetails/BrandPageDetails.jsx'
import Contact from './pages/contactPage/ContactPage.jsx'
import About from './pages/aboutPage/AboutPage.jsx'
import {Route, Routes, NavLink, useNavigate} from 'react-router-dom';
import logoBanner from './assets/logo-groot.svg'
import './App.css'
import Navigation from "./components/navigationComponent/Navigation.jsx";

function App() {
    const navigate = useNavigate();

    function onClick() {
        navigate("/")
    }
  return (
    <>
        <nav className="main-navigation outer-content-container">
            <div className="inner-nav-container">
                <button onClick={onClick} className="main-button">
                    <img className="logo" src={logoBanner} alt="Logo Banner" />
                </button>
                <ul className="navbar-nav">
                    <li>
                        <NavLink className={({ isActive }) => isActive ? "active-link" : "default-link"} to="/">Home</NavLink>
                    </li>
                </ul>
                <ul className="navbar-nav">
                    <li>
                        <NavLink className={({ isActive }) => isActive ? "active-link" : "default-link"} to="/merken">Merken</NavLink>
                    </li>
                </ul>
                <div className="nav-component">
                    <Navigation/>
                </div>
            </div>

        </nav>
      <main>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/merken" element={<Brands />} />
              <Route path="/merken/:id" element={<BrandsDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
          </Routes>
      </main>
    </>
  )
}

export default App
