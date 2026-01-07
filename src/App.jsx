import Home from './pages/homePage/HomePage.jsx'
import {Route, Routes, NavLink, Link} from 'react-router-dom';
import logoKlein from './assets/logoKlein/logo-klein.svg'
import './App.css'

function App() {

  return (
    <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <button>
                    <img src={logoKlein} alt="logoKlein" />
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
