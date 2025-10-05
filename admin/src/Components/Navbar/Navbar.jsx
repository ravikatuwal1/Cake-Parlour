import React from 'react';
import navlogo from '../../assets/nav-logo.png';
import navProfile from '../../assets/nav-profile.svg';
import { Navbar, Container } from "react-bootstrap";
import './Navbar.css'
const CustomNavbar = () => {
  return (
    <Navbar expand="lg" className="navbar py-3">
        {/* Left Logo with left margin */}
        <Navbar.Brand href="#" className="ms-3">
          <img src={navlogo} alt="Logo" height="50" />
        </Navbar.Brand>

        {/* Profile Image - always visible with right margin */}
        <div className="ms-auto d-flex align-items-center me-3">
          <img src={navProfile} alt="Profile" height="40" className="rounded-circle" />
        </div>
    </Navbar>
  );
};

export default CustomNavbar;
