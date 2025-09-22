import React from "react";
import TodoLogo from "../assets/todologo.png";
export const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <div className="header">
      <div className="header-container">
        <div style={{ display: "flex", alignItems: "center", padding: "1px", }}>
        <img   src={TodoLogo} alt="Todo Logo" style={{ height: "50px" }} />
        </div>
        <div className="logo">
          <h2>Manage Your Works Here</h2>
        </div>
        <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#home" className="nav-link">
                Tips
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">
                Contact Us
              </a>
            </li>
            <li className="nav-item">
              <a href="#login" className="nav-link login-btn">
                Login
              </a>
            </li>

            <li className="nav-item">
              <a href="#Signup" className="nav-link login-btn">
                Sign Up
              </a>
            </li>


          </ul>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  );
};
