import React from 'react';
import './VC.css';

const VC = () => {
  return (
    <section className="vc-section">
      <div className="vc-header">
        <h1>We help you achieve your goals in the Solana ecosystem.</h1>
        <p>Our team is ready to help founders, investors, and talent.</p>
      </div>

      <div className="vc-grid-container">
        
        {/* For Founders Card */}
        <div className="vc-card main-card">
          <div className="card-image-bg founders-bg"></div>
          <div className="card-content">
            <h2>For Founders</h2>
            <div className="inner-grid">
              <div className="info-block">
                <h3>Early-Stage Projects</h3>
                <p>Kickstart your Solana journey with our Instagrant program. Apply for a grant worth up to a $10K grant here.</p>
              </div>
              <div className="info-block">
                <h3>Setup in Dubai</h3>
                <p>Looking to establish your entity in Dubai? We've partnered with Harbour to assist you with the move.</p>
              </div>
              <div className="info-block">
                <h3>Fundraising Support</h3>
                <p>Planning to raise funds? Leverage our network of 90+ global VCs to be featured in our Spotlight Newsletter.</p>
              </div>
              <div className="info-block">
                <h3>General Enquiries</h3>
                <p>Have questions or want to explore partnerships? Reach out to us on our Telegram group!</p>
              </div>
            </div>
          </div>
        </div>

        {/* For VCs Card */}
        <div className="vc-card sub-card">
          <div className="card-image-bg vc-bg"></div>
          <div className="card-content">
            <h2>For VCs</h2>
            <div className="info-block">
              <h3>Want access to early-stage Solana projects?</h3>
              <p>Sign up for our newsletter here to stay informed about projects raising in the ecosystem.</p>
            </div>
            <div className="info-block">
              <h3>Interested in supporting projects as an angel?</h3>
              <p>Join the Solana Angels chat.</p>
            </div>
          </div>
        </div>

        {/* Talent Acquisition Card */}
        <div className="vc-card sub-card">
          <div className="card-image-bg talent-bg"></div>
          <div className="card-content">
            <h2>Talent Acquisition</h2>
            <div className="info-block">
              <h3>Want to hire the best?</h3>
              <p>Check out Superteam Earn for vetted candidates in the Solana ecosystem.</p>
            </div>
            <div className="info-block">
              <h3>Need a dev shop?</h3>
              <p>Our community members run devshops such as Dev Force 99 and BUILDERZ.Dev.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VC;