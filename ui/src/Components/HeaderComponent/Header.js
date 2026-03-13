import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import "./Header.css";

function Header() {

  const [role, setRole] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, [location.pathname]);

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  return (
    <header className="navbar">

      <div className="navbar_container">

        {/* Logo */}
        <div className="logo">
          <h2>
            <Link to="/">Online Course Management</Link>
          </h2>
        </div>

        {/* Menu */}
        <nav>
          <ul className="nav_links">

            {role === "admin" && (
              <>
                <li><Link className={isActive("/admin")} to="/admin">Dashboard</Link></li>
                <li><Link className={isActive("/course")} to="/course">Courses</Link></li>
                <li><Link className={isActive("/addbatch")} to="/addbatch">Batches</Link></li>
                <li><Link className={isActive("/studentlist")} to="/studentlist">Students</Link></li>
                <li><Link className={isActive("/admissionlist")} to="/admissionlist">Batch Booking List</Link></li>
                <li><Link to="/logout" className="logout_btn">Logout</Link></li>
              </>
            )}

            {role === "student" && (
              <>
                <li><Link className={isActive("/student")} to="/student">Dashboard</Link></li>
                <li><Link className={isActive("/batchlist1")} to="/batchlist1">Batches</Link></li>
                <li><Link className={isActive("/courselist")} to="/courselist">Courses</Link></li>
                <li><Link to="/logout" className="logout_btn">Logout</Link></li>
              </>
            )}

            {!role && (
              <>
                <li><Link className={isActive("/")} to="/">Home</Link></li>
                <li><Link className={isActive("/courselist")} to="/courselist">Courses</Link></li>
                <li><Link className={isActive("/batchlist1")} to="/batchlist1">Batches</Link></li>
                <li><Link className={isActive("/newuser")} to="/newuser">Register</Link></li>
                <li><Link className={isActive("/login")} to="/login">Login</Link></li>
              </>
            )}

          </ul>
        </nav>

        {/* Social Icons */}
        <div className="social_icons">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn />
          </a>
        </div>

      </div>

    </header>
  );
}

export default Header;