import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">© 2026 WeatherApp. All rights reserved.</p>
      <div className="footer-links">
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/privacy">Privacy</a>
      </div>
    </footer>
  );
}

export default Footer;