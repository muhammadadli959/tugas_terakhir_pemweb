// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">MyLibrary</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/add" className="btn primary">Add Book</Link>
        </div>
      </div>
    </nav>
  );
}
