import { Routes, Route, NavLink, Link } from 'react-router-dom'
import Home from './components/Home.jsx'
import SectionPractice from './components/SectionPractice.jsx'
import MockTest from './components/MockTest.jsx'
import Progress from './components/Progress.jsx'

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <span className="logo">T</span>
            TOEFL Mock
          </Link>
          <div className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              Home
            </NavLink>
            <NavLink
              to="/mock"
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              Full Mock
            </NavLink>
            <NavLink
              to="/progress"
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              Progress
            </NavLink>
          </div>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice/:section" element={<SectionPractice />} />
          <Route path="/mock" element={<MockTest />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="footer">
        Practice site for TOEFL-style mocks. Not affiliated with ETS. Scores are approximate.
      </footer>
    </div>
  )
}
