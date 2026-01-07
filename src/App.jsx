import Home from './pages/homePage/HomePage.jsx'
import {Route, Routes} from 'react-router-dom';
import './App.css'

function App() {

  return (
    <>
      <main>
          <Routes>
              <Route path="/" element={<Home />} />
          </Routes>
      </main>
    </>
  )
}

export default App
