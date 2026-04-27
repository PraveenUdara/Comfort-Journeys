import React, { useState } from 'react';
import { tourPackages } from '../data/packages';
import PackageCard from '../components/PackageCard';
import './Packages.css';

const categories = ['All', 'Cultural', 'Nature', 'Wildlife', 'Premium', 'Honeymoon', 'Adventure'];

const Packages = ({ onBook }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? tourPackages
    : tourPackages.filter(p => p.category === activeCategory);

  return (
    <div className="packages-page">
      <div className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <h1>Tour Packages</h1>
          <p>Discover Sri Lanka with our carefully crafted travel packages</p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="filter-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="packages-grid-full">
            {filtered.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} onBook={onBook} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-results">
              <p>No packages found for this category.</p>
            </div>
          )}
        </div>
      </section>

      <section className="custom-tour">
        <div className="container">
          <div className="custom-tour-content">
            <div className="custom-tour-text">
              <h2>Can't Find What You're Looking For?</h2>
              <p>We specialize in creating fully customized Sri Lanka tours tailored to your interests, budget, and travel dates. Tell us your dream trip and we'll make it happen.</p>
              <ul>
                <li>✅ Flexible dates and duration</li>
                <li>✅ Custom accommodation choices</li>
                <li>✅ Private or group tours</li>
                <li>✅ Special interest tours (photography, birdwatching, cooking)</li>
              </ul>
            </div>
            <div className="custom-tour-cta">
              <h3>Get a Custom Quote</h3>
              <p>Free consultation with our travel experts</p>
              <a href="https://wa.me/94771234567" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
