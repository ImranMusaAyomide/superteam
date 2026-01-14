import React from 'react';
import './ClickMember.css';

const ClickMember = () => {
  const handleViewAll = () => {
    // Add navigation or modal functionality here
    console.log('View All Members clicked');
  };

  return (
    <section className="perks-section">
      {/* Top Button */}
      <div className="center-btn-wrapper">
        <button className="view-all-btn" onClick={handleViewAll}>
          <span className="icon">👥</span> View All Members
        </button>
      </div>

      <div className="perks-content">
        <h1>Member Perks</h1>

        <div className="perks-grid">
          {/* Card 1 */}
          <div className="perk-card">
            <p>
              Our members benefit from global benefits from partners 
              like KAST, Harbour and AllDomains.
            </p>
            <button className="white-action-btn">Superteam Global Perks</button>
          </div>

          {/* Card 2 */}
          <div className="perk-card">
            <p>Get access to premium coworking spots.</p>
            <button className="white-action-btn">Shipyard</button>
          </div>
        </div>

        {/* Bottom Text */}
        <p className="global-network-text">
          We’re part of a massive global network of Superteams in more than 16 <br />
          countries. The sun never sets on Superteam.
        </p>
      </div>
    </section>
  );
};

export default ClickMember;