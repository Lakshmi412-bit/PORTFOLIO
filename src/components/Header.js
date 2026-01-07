import React from "react";
import "./Header.css";
import logo from "../assets/logo.png"; // Make sure you add a logo image here

function Header() {
  return (
    <header className="header-wrapper">
      <div className="glass-header">

          {/* Left: Name Logo */}
        <div className="brand">
          <a href="#home" className="name-logo">
            Naga <span>Sai</span> Lakshmi
          </a>
        </div>

        {/* Center: Nav */}
        <nav>
          <ul className="nav-links">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#workshops">Workshops</a></li>
            <li><a href="#certificates">Certificates</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;
