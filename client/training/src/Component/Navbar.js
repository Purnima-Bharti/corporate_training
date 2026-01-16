import React, { useState } from "react";
import "../Css/Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
       {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </div>

      <div className="logo">
        <span className="logo-highlight">Coach</span> CKC
      </div>

       {/* Navigation Links */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/home">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/online-training">Online Training</Link>
        <Link to="/corporate-college-training">Corporate & College</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/aboutus">About Us</Link>
      </div>
      
    </nav>
  );
}
