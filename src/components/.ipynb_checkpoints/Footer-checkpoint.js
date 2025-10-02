// src/components/Footer.js
import React from "react";
import './Footer.css';

function Footer() {
  const handleScroll = (event, id) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} DermaDetect. All rights reserved.</p>
      <div className="footer-links">
        <a href="#home" onClick={(e) => handleScroll(e, "home")}>Home</a>
        <a href="#howitworks" onClick={(e) => handleScroll(e, "howitworks")}>How it Works</a>
        <a href="#features" onClick={(e) => handleScroll(e, "features")}>Features</a>
        <a href="#faq" onClick={(e) => handleScroll(e, "faq")}>FAQ</a>
      </div>
    </footer>
  );
}

export default Footer;
