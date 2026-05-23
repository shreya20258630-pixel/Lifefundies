import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BusinessObjective from './pages/BusinessObjective'
import Contact from './pages/Contact'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <div className="brand">
            <span className="logo-mark">LF</span>
            <div>
              <p className="brand-name">LifeFundies</p>
              <p className="brand-tag">Guidance for life, clarity for youth.</p>
            </div>
          </div>

          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/objective">Objective</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/objective" element={<BusinessObjective />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer className="site-footer">
          <p>LifeFundies Private Limited — Purpose-driven life-guidance platform.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
