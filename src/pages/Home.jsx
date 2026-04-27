import React from 'react';
import Hero from '../components/Hero';
import { tourPackages, testimonials, destinations } from '../data/packages';
import PackageCard from '../components/PackageCard';
import './Home.css';

const Home = ({ onNavigate, onBook }) => {
  const featuredPackages = tourPackages.slice(0, 3);

  return (
    <div className="home">
      <Hero onNavigate={onNavigate} />

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Comfort Journeys LK?</h2>
            <div className="divider" />
            <p>We go beyond just booking tours — we create memories that last a lifetime</p>
          </div>
          <div className="features-grid">
            {[
              { icon: '🏆', title: 'Expert Local Guides', desc: 'Our guides are passionate locals with deep knowledge of Sri Lanka\'s culture, history, and hidden gems.' },
              { icon: '🚗', title: 'Comfortable Transport', desc: 'Travel in air-conditioned vehicles with professional drivers for a safe and comfortable journey.' },
              { icon: '💰', title: 'Best Value Packages', desc: 'Competitive pricing with no hidden costs. We offer the best value for your Sri Lanka adventure.' },
              { icon: '🎯', title: 'Customized Itineraries', desc: 'Every trip is tailored to your preferences, pace, and budget. Your journey, your way.' },
              { icon: '📞', title: '24/7 Support', desc: 'Our team is always available to assist you before, during, and after your trip.' },
              { icon: '⭐', title: '5-Star Rated', desc: 'Hundreds of happy travelers have rated us 5 stars for our exceptional service and experiences.' },
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="featured-packages">
        <div className="container">
          <div className="section-title">
            <h2>Popular Tour Packages</h2>
            <div className="divider" />
            <p>Handpicked experiences for every type of traveler</p>
          </div>
          <div className="packages-grid">
            {featuredPackages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} onBook={onBook} />
            ))}
          </div>
          <div className="view-all">
            <button className="btn btn-primary" onClick={() => onNavigate('packages')}>
              View All Packages →
            </button>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="destinations-section">
        <div className="container">
          <div className="section-title">
            <h2>Top Destinations</h2>
            <div className="divider" />
            <p>Explore the most breathtaking places Sri Lanka has to offer</p>
          </div>
          <div className="destinations-grid">
            {destinations.map((dest, i) => (
              <div key={i} className="dest-card" onClick={() => onNavigate('destinations')}>
                <img src={dest.image} alt={dest.name} loading="lazy" />
                <div className="dest-overlay">
                  <h3>{dest.name}</h3>
                  <p>{dest.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>What Our Travelers Say</h2>
            <div className="divider" />
            <p>Real experiences from real travelers</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="stars">{'⭐'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.country}</span>
                  </div>
                </div>
                <div className="testimonial-package">📦 {t.package}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Explore Sri Lanka?</h2>
            <p>Let us plan your perfect Sri Lanka adventure. Contact us today for a free consultation and customized itinerary.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={() => onNavigate('contact')}>
                Get Free Quote
              </button>
              <a href="https://wa.me/94771234567" className="btn btn-outline whatsapp-btn" target="_blank" rel="noopener noreferrer">
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
