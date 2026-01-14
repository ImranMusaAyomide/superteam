import React from 'react';
import './MoveToUAE.css';

const MoveToUAE = () => {
  const cards = [
    {
      title: "Moving to Dubai: FAQ",
      description: "You got your UAE visa and booked flights. Now what? Here are some frequently asked questions.",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Become a UAE Resident in 3 weeks.",
      description: "This is a simplified guide for crypto founders moving to the UAE.",
      img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "The Founders' Guide to UAE Crypto Law",
      description: "Read the comprehensive guide to navigating the UAE's crypto legal landscape.",
      img: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section className="move-section">
      {/* Background Layer */}
      <div className="move-bg">
        <img 
          src="https://images.unsplash.com/photo-1546412414-e1885261bc91?q=80&w=2000&auto=format&fit=crop" 
          alt="Dubai Skyline Background" 
        />
        <div className="move-overlay"></div>
      </div>

      <div className="move-container">
        <header className="move-header">
          <h1>Let us help you move to & setup your <br /> business in UAE.</h1>
          <p>Our team has helped hundreds of people move to and setup in the UAE. <br /> Let us guide you.</p>
          <button className="read-more-btn">📄 Read More</button>
        </header>

        <div className="glass-grid">
          {cards.map((card, index) => (
            <div key={index} className="glass-card">
              <div className="card-img-wrapper">
                <img src={card.img} alt={card.title} />
              </div>
              <div className="card-info">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoveToUAE;