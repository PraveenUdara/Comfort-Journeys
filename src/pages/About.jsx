import React from 'react';
import './About.css';

const About = ({ onNavigate }) => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <h1>About Us</h1>
          <p>Your trusted travel partner for Sri Lanka adventures</p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="about-intro">
            <div className="about-intro-text">
              <h2>Welcome to Comfort Journeys LK</h2>
              <div className="divider" style={{ margin: '16px 0' }} />
              <p>
                Comfort Journeys LK is a passionate Sri Lankan travel company dedicated to creating unforgettable experiences for travelers from around the world. We believe that travel is not just about visiting places — it's about connecting with cultures, creating memories, and discovering the true beauty of our island paradise.
              </p>
              <p>
                Founded by a team of experienced local travel enthusiasts, we combine deep local knowledge with world-class service standards. Whether you're a solo adventurer, a family on vacation, or a couple on your honeymoon, we craft personalized journeys that match your dreams and budget.
              </p>
              <p>
                From the ancient rock fortress of Sigiriya to the golden beaches of Mirissa, from the misty tea hills of Nuwara Eliya to the wild jungles of Yala — we know every corner of Sri Lanka and we're excited to share it with you.
              </p>
              <button className="btn btn-primary" onClick={() => onNavigate('contact')}>
                Get in Touch
              </button>
            </div>
            <div className="about-intro-image">
              <img
                src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=700&q=80"
                alt="Sri Lanka landscape"
              />
              <div className="about-badge">
                <span className="badge-num">500+</span>
                <span className="badge-text">Happy Travelers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="our-values">
        <div className="container">
          <div className="section-title">
            <h2>Our Values</h2>
            <div className="divider" />
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {[
              { icon: '🤝', title: 'Integrity', desc: 'We are transparent and honest in all our dealings. No hidden costs, no surprises.' },
              { icon: '💚', title: 'Sustainability', desc: 'We promote responsible tourism that respects local communities and the environment.' },
              { icon: '🌟', title: 'Excellence', desc: 'We strive for excellence in every aspect of your journey, from planning to execution.' },
              { icon: '❤️', title: 'Passion', desc: 'We are passionate about Sri Lanka and love sharing its wonders with the world.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <div className="section-title">
            <h2>Meet Our Team</h2>
            <div className="divider" />
            <p>Passionate locals who love sharing Sri Lanka with the world</p>
          </div>
          <div className="team-grid">
            {[
              { name: 'Kasun Perera', role: 'Founder & Lead Guide', emoji: '👨‍💼', exp: '10+ years experience', langs: 'English, Sinhala, Tamil' },
              { name: 'Nimal Silva', role: 'Senior Tour Guide', emoji: '🧭', exp: '8+ years experience', langs: 'English, German, Sinhala' },
              { name: 'Priya Fernando', role: 'Travel Consultant', emoji: '👩‍💻', exp: '6+ years experience', langs: 'English, French, Sinhala' },
              { name: 'Roshan Jayawardena', role: 'Driver & Guide', emoji: '🚗', exp: '12+ years experience', langs: 'English, Sinhala' },
            ].map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">{member.emoji}</div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <div className="team-info">
                  <span>⏱ {member.exp}</span>
                  <span>🗣 {member.langs}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="certifications">
        <div className="container">
          <div className="cert-content">
            <h2>Licensed & Certified</h2>
            <p>Comfort Journeys LK is a fully licensed and registered travel company in Sri Lanka, operating under the Sri Lanka Tourism Development Authority (SLTDA).</p>
            <div className="cert-badges">
              <div className="cert-badge">🏛 SLTDA Registered</div>
              <div className="cert-badge">🌍 Responsible Tourism</div>
              <div className="cert-badge">⭐ 5-Star Rated</div>
              <div className="cert-badge">🔒 Secure Payments</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
