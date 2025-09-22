import React, { useEffect, useState } from "react";
import TodoLogo from "../assets/todologo.png";
export const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`header ${isScrolled ? "header-transparent" : ""}`}>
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
              <a href="#/tips" className="nav-link">
                Tips
              </a>
            </li>
            <li className="nav-item">
              <a href="#/about" className="nav-link">
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="https://www.linkedin.com/in/abdulmalik-muze-819951319" target="_blank" rel="noopener noreferrer" className="nav-link">
                Contact Us
              </a>
            </li>
            <li className="nav-item">
              <a href="#login" className="nav-link login-btn" onClick={(e) => { e.preventDefault(); setIsLoginOpen(true); }}>
                Login
              </a>
            </li>

            <li className="nav-item">
              <a href="#signup" className="nav-link login-btn" onClick={(e) => { e.preventDefault(); setIsSignupOpen(true); }}>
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
      {/* Login Modal */}
      {isLoginOpen && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="modal" style={{ background: '#fff', padding: '16px', borderRadius: '8px', width: 'min(420px, 90vw)' }}>
            <h3 style={{ marginTop: 0 }}>Login</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input type="email" placeholder="Email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
              <input type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button type="button" onClick={() => setIsLoginOpen(false)} style={{ padding: '8px 12px' }}>Cancel</button>
              <button type="button" onClick={() => { /* stub login */ setIsLoginOpen(false); }} style={{ padding: '8px 12px', background: '#5faefc', color: '#fff', border: 'none', borderRadius: '6px' }}>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {isSignupOpen && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="modal" style={{ background: '#fff', padding: '16px', borderRadius: '8px', width: 'min(480px, 90vw)' }}>
            <h3 style={{ marginTop: 0 }}>Sign Up</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input type="text" placeholder="Full name" value={signupName} onChange={(e) => setSignupName(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
              <input type="email" placeholder="Email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
              <input type="password" placeholder="Password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '6px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button type="button" onClick={() => setIsSignupOpen(false)} style={{ padding: '8px 12px' }}>Cancel</button>
              <button type="button" onClick={() => { /* stub signup */ setIsSignupOpen(false); }} style={{ padding: '8px 12px', background: '#3e8ef7', color: '#fff', border: 'none', borderRadius: '6px' }}>Create Account</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
