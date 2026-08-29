import { Routes, Route, NavLink, Link } from 'react-router-dom'
import Home from './components/Home.jsx'
import SectionPractice from './components/SectionPractice.jsx'
import MockTests from './components/MockTests.jsx'
import MockTest from './components/MockTest.jsx'
import Progress from './components/Progress.jsx'
import ToeflFormat from './components/ToeflFormat.jsx'

function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 28 28">
      <path
        className="logo-a"
        fill="#3b82f6"
        fillRule="evenodd"
        d="M15.052 0c6.914.513 12.434 6.033 12.947 12.947h-5.015a7.932 7.932 0 0 1-7.932-7.932V0Zm-2.105 22.985V28C6.033 27.487.513 21.967 0 15.053h5.015a7.932 7.932 0 0 1 7.932 7.932Z"
        clipRule="evenodd"
      />
      <path
        fill="#93c5fd"
        fillRule="evenodd"
        d="M0 12.947C.513 6.033 6.033.513 12.947 0v5.015a7.932 7.932 0 0 1-7.932 7.932H0Zm22.984 2.106h5.015C27.486 21.967 21.966 27.487 15.052 28v-5.015a7.932 7.932 0 0 1 7.932-7.932Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <Logo />
            <span>TOEFL Practice</span>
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
              to="/mock-tests"
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              Mock Tests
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
        <div className="nav-pad" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice/:section" element={<SectionPractice />} />
          <Route path="/mock-tests" element={<MockTests />} />
          <Route path="/mock" element={<MockTest />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/toefl-2026-format" element={<ToeflFormat />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="footer">
        Practice site for TOEFL-style mocks. Not affiliated with ETS. Scores are approximate.
      </footer>
    </div>
  )
}
