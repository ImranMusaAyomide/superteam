import React from 'react';
import './TrustedBy.css';

// 1. Import all logos from your assets folder
import Flash from './assets/flash.png';
import DeBridge from './assets/debridge.png';
import Backpack from './assets/backpack.png';
import Forma from './assets/forma.png';
import Helius from './assets/helius.png';
import Syndica from './assets/sydica.png';
import Turbin3 from './assets/turbin3.png';
import OroGold from './assets/orogold.png';

const TrustedBy = () => {
  // 2. Reference the imported variables here (no quotes around them)
  const logos = [
    { name: "Flash Trade", src: Flash },
    { name: "deBridge", src: DeBridge },
    { name: "Backpack", src: Backpack },
    { name: "Forma", src: Forma },
    { name: "Helius", src: Helius },
    { name: "Syndica", src: Syndica },
    { name: "Turbin3", src: Turbin3 },
    { name: "Oro Gold", src: OroGold }
  ];

  return (
    <section className="trusted-section">
      <div className="trusted-content">
        <h2>Trusted by Solana's top projects.</h2>
        <p>
          We’ve helped teams from around the world to relocate to Dubai, get 
          into accelerator programs, raise money and hire talented engineers. 
          <br />
          <strong>Superteam is a cheat code.</strong>
        </p>

        <div className="logo-grid">
          {logos.map((logos, index) => (
            <div key={index} className="logo-item">
              {/* 3. The <img> tag is now active */}
              <img src={logos.src} alt={logos.name} className="trusted-logo-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;