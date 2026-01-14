import React from 'react';
import './Deliver.css';

const Deliver = () => {
  return (
    <section className="deliver-section">
      {/* Background with Sunset Skyline */}
      <div className="deliver-bg">
        <img 
          src="https://images.unsplash.com/photo-1528702748617-c64d49f918af?q=80&w=2000&auto=format&fit=crop" 
          alt="Dubai Sunset Skyline" 
        />
        <div className="deliver-overlay"></div>
      </div>

      <div className="deliver-container">
        <div className="deliver-header">
          <h2>We deliver results.</h2>
          <p>Watch the video below to learn about the Superteam UAE community's impressive achievements.</p>
        </div>

        {/* Video Embed Container */}
        <div className="video-wrapper">
          <iframe width="560" height="315" src="https://www.youtube.com/embed/6ZIH_8Ll8BI?si=Z6gD1T2y8eSQUMe_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
          </iframe>
        </div>
      </div>
    </section>
  );
};

export default Deliver;