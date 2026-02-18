import React, { useState } from "react";
import "./navbar.css";
import logo3 from "../assets/logo3.png";
import Login from "../logsign/login";
import Signup from "../logsign/signup";
import guser from "../assets/guser.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLogin(false);
    setShowSignup(false);
    alert("You have been logged out!");
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <img src={logo3} alt="Weather Quest Logo" className="brand-logo" />
          <span className="brand-name">Weather Quest</span>
        </div>

        <div className="navbar-right">
          <div className="menu-icon" onClick={toggleMenu}>
            <span className="material-icons">
              {menuOpen ? "close" : "menu"}
            </span>
          </div>

          <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
            {/* USER IMAGE */}
            <img src={guser} alt="User" className="guser" />

            {!isLoggedIn ? (
              <>
                <button
                  className="nav-button"
                  onClick={() => setShowLogin(true)}
                >
                  Login
                </button>
                <button
                  className="nav-button"
                  onClick={() => setShowSignup(true)}
                >
                  Signup
                </button>
              </>
            ) : (
              <button className="nav-button" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      {showLogin && (
        <div className="overlay">
          <div className="overlay-content">
            <Login
              onLoginSuccess={() => {
                setIsLoggedIn(true);
                setShowLogin(false);
              }}
              onClose={() => setShowLogin(false)}
            />
          </div>
        </div>
      )}

      {showSignup && (
        <div className="overlay">
          <div className="overlay-content">
            <Signup
              onSignupSuccess={() => {
                setIsLoggedIn(true);
                setShowSignup(false);
              }}
              onClose={() => setShowSignup(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
