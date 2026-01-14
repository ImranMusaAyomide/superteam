import React from 'react';
import Logo from './assets/logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      {/* 1. Final Call to Action Area */}
      <div className="cta-area">
        <div className="cta-bg-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop" 
            alt="Dubai Skyline" 
            className="cta-bg-img"
          />
          <div className="cta-overlay"></div>
        </div>
        
        <div className="cta-content">
          <h2>Join Superteam UAE</h2>
          <p>Accelerate your tech journey with Superteam UAE. Connect, learn and grow in the crypto capital.</p>
          <button className="join-community-btn">
            <span className="btn-icon">👥</span> Join the Community
          </button>
        </div>
      </div>

      {/* 2. Legal and Branding Area */}
      <div className="legal-area">
        <div className="legal-top">
          <div className="footer-logo">
            <span className="st-symbol"><img src={Logo} alt="" className='Logo'/></span> 
          </div>
          
          <div className="footer-meta">
            <span className="copyright">© 2026 Superteam UAE. All rights reserved. Made by Goatfish</span>
            <div className="legal-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms & Conditions</a>
            </div>
            <div className="social-links">
          <i class="fa-brands fa-x-twitter"></i>
          <i class="fa-brands fa-telegram"></i>
            </div>
          </div>
        </div>

        {/* Massive Branded Text at Bottom */}
        <div className="massive-footer-text">
          superteam
        </div>
      </div>
    </footer>
  );
};

export default Footer;