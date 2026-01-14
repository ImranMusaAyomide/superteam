import React from 'react';
import Logo from './assets/logo.png';
import './Header.css';

const Header = () => {
  return (
    <header className="hero-container">
      {/* Background Image Layer */}


      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src={Logo} alt="Superteam UAE" />
        </div>
        <ul className="nav-links">
          <li>Events</li>
          <li>Projects</li>
          <li>Members</li>
          <li>Opportunities</li>
          <li>Memberships</li>
          <li>Wall of Love</li>
          <li>Move to Dubai</li>
        </ul>
        <div className="nav-socials">
          <i class="fa-brands fa-x-twitter"></i>
          <i class="fa-brands fa-telegram"></i>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="hero-content">
        <h1>We lead Solana's growth <br /> in the UAE <span className="country-code">AE</span></h1>
        <p>Founders, creators, and investors unite to shape Solana's future.</p>
      </div>
    </header>
  );
};

export default Header;