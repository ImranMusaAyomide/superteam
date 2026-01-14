import React from 'react';
import './Latest.css';

// Importing your local assets if you have them, otherwise using sharp Unsplash links
const Latest = () => {
  const updates = [
    {
      user: "Alex Scott",
      handle: "@afscott",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      text: "I'm proud of the work we're doing in the UAE. ADGM stands out globally as a pioneer of progressive blockchain regulation. This collaboration will have a positive impact for web3 founders around the world.",
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?w=800&q=80",
      type: "tweet"
    },
    {
      user: "New Tribe Capital",
      handle: "@newtribecap",
      avatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      text: "Solana is one of the strongest ecosystems out there and keeps growing. It was an awesome evening at the Founder's Villa Demo Day 2, with our fellow #VC friends and some innovative projects building on @solana 🔥",
      type: "text-only"
    },
    {
      user: "Valentina",
      handle: "@vaacross",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "I applied for residency in Dubai and was rejected twice. Then I reached out to @afscott, who quickly connected me with an agency that handled everything. Within days, my application was approved. @SuperteamAE is truly a life changing resource.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      type: "tweet"
    },
    {
      user: "Joe Takayama",
      handle: "@takayamajoe",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      text: "Alex and @SuperteamAE were one of my key milestones. It opened up so many doors for you. The ecosystem in the UAE is unmatched right now.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      type: "tweet"
    }
  ];

  return (
    <section className="latest-section">
      <div className="latest-header">
        <h1>The latest by Superteam UAE</h1>
        <p>Driven by creators, loved by the community.</p>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="masonry-wrapper">
        <div className="masonry-grid">
          {updates.map((post, index) => (
            <div key={index} className="latest-card">
              <div className="card-header">
                <img src={post.avatar} alt={post.user} className="user-avatar" />
                <div className="user-meta">
                  <span className="user-name">{post.user}</span>
                  <span className="user-handle">{post.handle}</span>
                </div>
              </div>
              <p className="card-body-text">{post.text}</p>
              {post.image && (
                <div className="card-image-wrapper">
                  <img src={post.image} alt="Update" className="sharp-img" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Latest;