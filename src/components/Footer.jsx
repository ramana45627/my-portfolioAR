import React from "react";
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo / Name */}
        <h2 className="footer-title">Akhil Rao</h2>
        <p className="footer-sub">Web Developer • UI/UX • Designer</p>

        {/* Social Icons */}
        <div className="footer-socials">
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="icon">
            <FaWhatsapp />
          </a>
          <a href="mailto:example@gmail.com" className="icon">
            <FaEnvelope />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="icon">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="icon">
            <FaLinkedin />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="icon">
            <FaGithub />
          </a>
        </div>

        {/* Bottom Row */}
        <p className="footer-copy">© 2025 Akhil Rao. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;