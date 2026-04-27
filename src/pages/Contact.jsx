import React, { useState } from 'react';
import './Contact.css';

const Contact = ({ bookedPackage, onClearBooking }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    package: bookedPackage ? bookedPackage.title : '',
    travelers: '2',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onClearBooking) onClearBooking();
  };

  if (submitted) {
    return (
      <div className="contact-page">
        <div className="contact-hero">
          <div className="contact-hero-overlay" />
          <div className="container contact-hero-content">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you</p>
          </div>
        </div>
        <section>
          <div className="container">
            <div className="success-message">
              <div className="success-icon">✅</div>
              <h2>Thank You for Your Inquiry!</h2>
              <p>We've received your message and will get back to you within 24 hours. Our team is excited to help plan your Sri Lanka adventure!</p>
              <a href="https://wa.me/94771234567" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                💬 Chat on WhatsApp for Faster Response
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-overlay" />
        <div className="container contact-hero-content">
          <h1>Contact Us</h1>
          <p>Let's plan your perfect Sri Lanka adventure</p>
        </div>
      </div>

      <section>
        <div className="container">
          {bookedPackage && (
            <div className="booking-notice">
              🎉 You're booking: <strong>{bookedPackage.title}</strong> — Fill in your details below
            </div>
          )}

          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Ready to explore Sri Lanka? Contact us and we'll create your perfect itinerary. We respond within 24 hours.</p>

              <div className="info-cards">
                <div className="info-card">
                  <span className="info-icon">📞</span>
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <a href="tel:+94771234567">+94 77 123 4567</a>
                  </div>
                </div>
                <div className="info-card">
                  <span className="info-icon">✉️</span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@comfortjourneyslk.com">info@comfortjourneyslk.com</a>
                  </div>
                </div>
                <div className="info-card">
                  <span className="info-icon">📍</span>
                  <div>
                    <strong>Location</strong>
                    <span>Colombo, Sri Lanka</span>
                  </div>
                </div>
                <div className="info-card">
                  <span className="info-icon">🕐</span>
                  <div>
                    <strong>Office Hours</strong>
                    <span>Mon–Sat: 8AM – 8PM (IST)</span>
                  </div>
                </div>
              </div>

              <div className="social-section">
                <h3>Follow Us</h3>
                <div className="contact-social">
                  <a href="https://www.facebook.com/comfortjourneyslk" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                    📘 Facebook
                  </a>
                  <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer" className="social-link whatsapp">
                    💬 WhatsApp
                  </a>
                  <a href="#" className="social-link instagram">
                    📸 Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-wrap">
              <h2>Send Us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="country">Country *</label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="Your country"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="package">Interested Package</label>
                    <select id="package" name="package" value={form.package} onChange={handleChange}>
                      <option value="">Select a package</option>
                      <option>Cultural Triangle Explorer</option>
                      <option>Hill Country & Tea Trails</option>
                      <option>Beach & Wildlife Safari</option>
                      <option>Complete Sri Lanka Tour</option>
                      <option>Romantic Honeymoon Package</option>
                      <option>Adventure & Trekking</option>
                      <option>Custom Package</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="travelers">Number of Travelers</label>
                    <select id="travelers" name="travelers" value={form.travelers} onChange={handleChange}>
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5+">5+ People</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="date">Preferred Travel Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message / Special Requirements</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about your travel plans, special requirements, or any questions..."
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Inquiry →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
