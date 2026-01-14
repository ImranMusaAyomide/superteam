import React from 'react';
import './HowToBecome.css';
// Import your asset here
import UAE from './assets/uae.png'; 
import Shake from './assets/shake.png'; 
import Sol from './assets/solana.png'; 
import Samples from './assets/samples.png'; 

const HowToBecome = () => {
  return (
    <section className="how-section">
      <div className="how-container">
         
        {/* Left Content Side */}
        <div className="how-content">
          <h2 className="how-title">How to become a member.</h2>
          <p className="how-description">
            Superteam is a permissionless community of the best talent in the 
            Solana ecosystem. To join, you simply need to start contributing. 
            Members are selected based on their proof of work.
          </p>
          
          <div className="how-steps">
            <div className="step-item">
              <span className="step-number">01</span>
              <p>Explore open bounties and projects.</p>
            </div>
            <div className="step-item">
              <span className="step-number">02</span>
              <p>Submit high-quality work and get paid.</p>
            </div>
            <div className="step-item">
              <span className="step-number">03</span>
              <p>Get nominated for membership by existing members.</p>
            </div>
          </div>

          <button className="apply-btn">Apply for Membership</button>
        </div>

        {/* Right Image Side */}
        <div className="how-image-wrapper">
          <img 
            src={UAE} 
            alt="Superteam Members" 
            className="how-image" 
          />
        </div>

      </div>
    </section>
  );
};

export default HowToBecome;