import React from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>✈</span>
              <div>
                <span className="footer-logo-main">Comfort Journeys</span>
                <span className="footer-logo-sub">LK</span>
              </div>
            </div>
            <p>Your trusted travel partner for unforgettable Sri Lanka experiences. We craft personalized journeys that connect you with the true spirit of the island.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/comfortjourneyslk" target="_blank" rel="noopener noreferrer" className="social-btn facebook" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="social-btn instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" className="social-btn whatsapp" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {['home','packages','destinations','about','contact'].map(page => (
                <li key={page}>
                  <button onClick={() => onNavigate(page)}>
                    {page.charAt(0).toUpperCase() + page.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Tour Packages</h4>
            <ul>
              <li><button onClick={() => onNavigate('packages')}>Cultural Triangle</button></li>
              <li><button onClick={() => onNavigate('packages')}>Hill Country & Tea</button></li>
              <li><button onClick={() => onNavigate('packages')}>Beach & Wildlife</button></li>
              <li><button onClick={() => onNavigate('packages')}>Complete Sri Lanka</button></li>
              <li><button onClick={() => onNavigate('packages')}>Honeymoon Package</button></li>
              <li><button onClick={() => onNavigate('packages')}>Adventure Trekking</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <span>📍</span>
                <span>Colombo, Sri Lanka</span>
              </div>
              <div className="contact-item">
                <span>📞</span>
                <a href="tel:+94771234567">+94 77 123 4567</a>
              </div>
              <div className="contact-item">
                <span>✉️</span>
                <a href="mailto:info@comfortjourneyslk.com">info@comfortjourneyslk.com</a>
              </div>
              <div className="contact-item">
                <span>🕐</span>
                <span>Mon–Sat: 8AM – 8PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Comfort Journeys LK. All rights reserved.</p>
          <p>Crafted with ❤️ for Sri Lanka travelers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
