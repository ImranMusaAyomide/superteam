import React from 'react';
import './JoinUs.css';

const JoinUs = () => {
  const events = [
    {
      date: "Tomorrow Thursday",
      time: "5:00 PM - 8:00 PM GMT+4",
      title: "Solana Padel Match 2026",
      by: "By Superteam Middle East",
      location: "Dubai, UAE",
      img: "https://placehold.co/100x100/111/white?text=Padel"
    },
    {
      date: "Jan 29 Thursday",
      time: "4:00 PM - 7:00 PM GMT+4",
      title: "Solana Social Mixer",
      by: "By Superteam Middle East",
      location: "Dubai, Dubai",
      img: "https://placehold.co/100x100/111/white?text=Mixer"
    },
    {
      date: "Feb 11 Wednesday",
      time: "9:00 AM - 12:00 PM GMT+4",
      title: "Solana Together: Valentine's Lunch",
      by: "By Superteam Middle East",
      location: "Dubai, UAE",
      img: "https://placehold.co/100x100/111/white?text=Lunch"
    }
  ];

  return (
    <section className="join-section">
      {/* Background Image */}
      <div className="join-bg">
        <img 
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop" 
          alt="Dubai Skyline" 
        />
        <div className="join-overlay"></div>
      </div>

      <div className="join-container">
        {/* Left Side: Content */}
        <div className="join-left">
          <h2>Join us for our <br /> upcoming events.</h2>
          <p className="description">
            Find your tribe and ignite your passion. We're here to 
            support your journey in the Solana ecosystem. Our events 
            are the best place to learn more.
          </p>

          <div className="glass-card">
            <p>
              Cowork, network and learn with founders, builders, investors and 
              policy leaders who want to contribute to economic and 
              technological advancement in the UAE, through Solana.
            </p>
            <div className="btn-group">
              <button className="white-btn">
                <span>🏠</span> Solana Economic Zone: Dubai
              </button>
              <button className="white-btn">
                <span>🏠</span> Solana Economic Zone: Abu Dhabi
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Event List */}
        <div className="join-right">
          <div className="event-list-container">
            {events.map((event, index) => (
              <div key={index} className="event-group">
                <div className="event-date-header">
                   <span className="dot"></span> {event.date}
                </div>
                <div className="event-card">
                  <div className="event-info">
                    <span className="event-time">{event.time}</span>
                    <h3>{event.title}</h3>
                    <p className="event-by">👥 {event.by}</p>
                    <p className="event-loc">📍 {event.location}</p>
                  </div>
                  <div className="event-image">
                    <img src={event.img} alt={event.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;