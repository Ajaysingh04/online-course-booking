import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">

        {/* About Section */}
        <div className="footer_section">
          <h3>Universal Informatics</h3>
          <p>
            We provide professional IT training in Web Development, 
            Data Science, AI/ML, Cyber Security and more.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer_section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courselist">Courses</Link></li>
            <li><Link to="/BatchList1">Batches</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer_section">
          <h4>Contact Us</h4>
          <p>Email: info@universalinformatics.com</p>
          <p>Phone: +91 7389451349</p>
          <p>Location: Indore, India</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer_bottom">
        © 2026 Universal Informatics | Designed by Ajay Singh
      </div>
    </footer>
  );
}

export default Footer;