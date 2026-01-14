import React from 'react';
import Team1 from './assets/team1.png';
import Team2 from './assets/team2.png';
import Team3 from './assets/team3.png';
import Team4 from './assets/team4.png';
import Team5 from './assets/team5.png'; 
import './Team.css';

const Team = () => {
  return (
    <section className="team-section">
      
      {/* 2. Photo Gallery Area */}
      <div className="gallery-container">
        <div className="gallery-grid top-row">
          <div className="gallery-item"><img src={Team1} alt="Team 1" /></div>
          <div className="gallery-item"><img src={Team2} alt="Team 2" /></div>
          <div className="gallery-item"><img src={Team3} alt="Team 3" /></div>
        </div>
        <div className="gallery-grid bottom-row">
          <div className="gallery-item large"><img src={Team4} alt="Team 4" /></div>
          <div className="gallery-item large"><img src={Team5}alt="Team 5" /></div>
        </div>
      </div>
    </section>
  );
};

export default Team;