import React, { useState, useEffect } from 'react';
import './Hero.css';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1600&q=80",
    title: "Discover the Wonder of Sri Lanka",
    subtitle: "Ancient temples, misty mountains, golden beaches — all in one island paradise",
  },
  {
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=1600&q=80",
    title: "Journey Through Tea Country",
    subtitle: "Breathtaking hill country, scenic train rides, and world-famous Ceylon tea",
  },
  {
    image: "https://images.unsplash.com/photo-1559628233-100c798642d0?w=1600&q=80",
    title: "Wildlife & Beach Adventures",
    subtitle: "Spot leopards at Yala, watch blue whales at Mirissa, relax on pristine beaches",
  },
];

const Hero = ({ onNavigate }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content container">
        <div className="hero-badge">🌴 Sri Lanka's Trusted Travel Partner</div>
        <h1>{slides[current].title}</h1>
        <p>{slides[current].subtitle}</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => onNavigate('packages')}>
            Explore Packages
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('contact')}>
            Plan My Trip
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">500+</span>
            <span className="stat-label">Happy Travelers</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">50+</span>
            <span className="stat-label">Tour Packages</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">5★</span>
            <span className="stat-label">Rated Service</span>
          </div>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
