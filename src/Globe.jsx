import React from 'react';
import './Globe.css';

const Globe = () => {
  const countries = [
    { name: "UK", top: "15%", left: "46%" },
    { name: "GERMANY", top: "8%", left: "51%" },
    { name: "FRANCE", top: "25%", left: "48%" },
    { name: "BALKANS", top: "28%", left: "55%" },
    { name: "TURKEY", top: "35%", left: "62%" },
    { name: "UAE", top: "75%", left: "68%" },
    { name: "INDIA", top: "85%", left: "76%" },
    { name: "NIGERIA", top: "88%", left: "50%" },
    { name: "CANADA", top: "82%", left: "15%" },
  ];

  return (
    <section className="globe-section">
      <div className="globe-container">
        {/* Large "st" logo background */}
        <div className="st-logo-bg">st</div>

        {/* Purple World Map Image */}
        <div className="world-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=2000&auto=format&fit=crop" 
            alt="Global Network" 
            className="purple-earth"
          />
          
          {/* Location Markers */}
          {countries.map((country, index) => (
            <div 
              key={index} 
              className="location-marker" 
              style={{ top: country.top, left: country.left }}
            >
              <div className="marker-line"></div>
              <span className="country-label">{country.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Globe;