import Home from './pages/homePage/HomePage.jsx'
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
            </div>
        </nav>
      <main>
          <Routes>
              <Route path="/" element={<Home />} />
          </Routes>
      </main>
    </>
  )
}

export default App
