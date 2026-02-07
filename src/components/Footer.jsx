import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo / Name */}
        <div className="footer-logo">
          <h2>Savindu Alakanka</h2>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Connect With Me</h3>
          <div className="social-icons">
            <a href="https://github.com/savindu-alakanka" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/savindu-alakanka" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:savindu@example.com">Email</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Savindu Alakanka. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
