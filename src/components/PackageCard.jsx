import React, { useState } from 'react';
import './PackageCard.css';

const PackageCard = ({ pkg, onBook }) => {
  const [expanded, setExpanded] = useState(false);

  const categoryColors = {
    Cultural: '#8e44ad',
    Nature: '#27ae60',
    Wildlife: '#e67e22',
    Premium: '#c0392b',
    Honeymoon: '#e91e8c',
    Adventure: '#2980b9',
  };

  return (
    <div className="pkg-card">
      <div className="pkg-image-wrap">
        <img src={pkg.image} alt={pkg.title} loading="lazy" />
        <span
          className="pkg-category"
          style={{ background: categoryColors[pkg.category] || '#333' }}
        >
          {pkg.category}
        </span>
        <div className="pkg-price">{pkg.price}<span>/person</span></div>
      </div>

      <div className="pkg-body">
        <h3>{pkg.title}</h3>
        <div className="pkg-meta">
          <span>🕐 {pkg.duration}</span>
        </div>
        <p className="pkg-desc">{pkg.description}</p>

        <div className="pkg-highlights">
          {pkg.highlights.slice(0, 3).map((h, i) => (
            <span key={i} className="highlight-tag">✓ {h}</span>
          ))}
          {pkg.highlights.length > 3 && (
            <span className="highlight-tag more">+{pkg.highlights.length - 3} more</span>
          )}
        </div>

        {expanded && (
          <div className="pkg-details">
            <h4>Itinerary</h4>
            <div className="itinerary">
              {pkg.itinerary.map(day => (
                <div key={day.day} className="itinerary-day">
                  <div className="day-num">Day {day.day}</div>
                  <div>
                    <strong>{day.title}</strong>
                    <p>{day.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <h4>Package Includes</h4>
            <ul className="includes-list">
              {pkg.includes.map((item, i) => (
                <li key={i}>✅ {item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="pkg-actions">
          <button
            className="btn-text"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? '▲ Show Less' : '▼ View Details'}
          </button>
          <button className="btn btn-primary" onClick={() => onBook(pkg)}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
