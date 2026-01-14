import React from 'react';
import './Member.css';

const Member = () => {
  const members = [
    { name: "CryptoBae", role: "KOL", img: "https://i.pravatar.cc/300?u=ba" },
    { name: "Xoheb Shah", role: "Flash Trade", img: "https://i.pravatar.cc/300?u=xs" },
    { name: "Mert Mumtaz", role: "Helius", img: "https://i.pravatar.cc/300?u=mm" },
    { name: "Kash Dhanda", role: "Superteam", img: "https://i.pravatar.cc/300?u=kd" },
    { name: "Farhaj Mayan", role: "Formacity", img: "https://i.pravatar.cc/300?u=fm" },
    { name: "Anas", role: "Flash Trade", img: "https://i.pravatar.cc/300?u=an" },
    { name: "Alex Smirnov", role: "DeBridge", img: "https://i.pravatar.cc/300?u=as" },
    { name: "Sherry Peter", role: "DeBridge", img: "https://i.pravatar.cc/300?u=sp" }
  ];

  return (
    <section className="member-section">
      <div className="member-header">
        <h1>
          Our members are industry leaders, top tier founders <br /> 
          and influential creators.
        </h1>
      </div>

      <div className="marquee-container">
        <div className="marquee-track">
          {/* We render the array twice to ensure a seamless infinite loop */}
          {members.map((member, index) => (
            <MemberCard key={`list1-${index}`} member={member} />
          ))}
          {members.map((member, index) => (
            <MemberCard key={`list2-${index}`} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
};

const MemberCard = ({ member }) => (
  <div className="member-card">
    <div className="member-image">
      <img src={member.img} alt={member.name} />
    </div>
    <div className="member-info">
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </div>
  </div>
);

export default Member;