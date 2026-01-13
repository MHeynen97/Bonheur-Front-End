import Home from './pages/homePage/HomePage.jsx'
import Brands from './pages/brandPage/BrandPage.jsx'
import Contact from './pages/contactPage/ContactPage.jsx'
import About from './pages/aboutPage/AboutPage.css.jsx'
import {Route, Routes, NavLink, Link} from 'react-router-dom';
import logoKlein from './assets/logo-klein.svg'
import './App.css'

function App() {

  return (
    <>
        <nav className="main-navigation outer-content-container">
            <div className="inner-nav-container">
                <button>
                    <img className="logo" src={logoKlein} alt="logoKlein" />
                </button>
                <ul className="navbar-nav">
                    <li>
                        <NavLink className={({ isActive }) => isActive ? "active-link" : "default-link"} to="/">Home</NavLink>
                    </li>
                </ul>
                <ul className="navbar-nav">
                    <li>
                        <NavLink className={({ isActive }) => isActive ? "active-link" : "default-link"} to="/">Merken</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
      <main>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/merken" element={<Brands />} />
              <Route path="/merken/id" element={<brandId />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
          </Routes>
      </main>
    </>
  )
}

export default App
