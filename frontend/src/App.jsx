import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LandingPage from "./LandingPage";
import Scanner from "./Scanner";
import About from "./About";

function App() {
  return (
    <Router>
      <div className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand">AI PhishDetect</Link>
          <nav>
            <Link to="/scanner" className="navlink">Scanner</Link>
            <Link to="/about" className="navlink">About</Link>
          </nav>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} AI PhishDetect — Built by Veronica</div>
      </footer>
    </Router>
  );
}

export default App;
