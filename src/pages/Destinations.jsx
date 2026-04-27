import React from 'react';
import './Destinations.css';

const allDestinations = [
  {
    name: "Sigiriya",
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80",
    category: "Cultural",
    desc: "The iconic Lion Rock fortress, a UNESCO World Heritage Site rising 200m above the jungle. Climb to the top for panoramic views and ancient frescoes.",
    highlights: ["UNESCO World Heritage Site", "Ancient frescoes", "Water gardens", "Panoramic views"],
    bestTime: "January – April",
  },
  {
    name: "Kandy",
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=800&q=80",
    category: "Cultural",
    desc: "Sri Lanka's cultural capital, home to the sacred Temple of the Tooth Relic. Surrounded by hills, lakes, and lush botanical gardens.",
    highlights: ["Temple of Tooth Relic", "Botanical Gardens", "Kandy Lake", "Cultural shows"],
    bestTime: "Year-round",
  },
  {
    name: "Ella",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    category: "Nature",
    desc: "A charming hill town famous for its stunning Nine Arch Bridge, tea plantations, and the scenic train journey from Kandy.",
    highlights: ["Nine Arch Bridge", "Little Adam's Peak", "Ravana Falls", "Tea estates"],
    bestTime: "December – March",
  },
  {
    name: "Mirissa",
    image: "https://images.unsplash.com/photo-1559628233-100c798642d0?w=800&q=80",
    category: "Beach",
    desc: "A paradise beach town on the south coast, famous for whale watching, surfing, and stunning sunsets over the Indian Ocean.",
    highlights: ["Whale watching", "Surfing", "Coconut Tree Hill", "Seafood restaurants"],
    bestTime: "November – April",
  },
  {
    name: "Galle",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    category: "Cultural",
    desc: "A beautifully preserved Dutch colonial fort city on the southwest coast. Walk the ramparts, explore boutique shops, and enjoy ocean views.",
    highlights: ["Galle Fort (UNESCO)", "Dutch architecture", "Lighthouse", "Boutique shops"],
    bestTime: "November – April",
  },
  {
    name: "Yala National Park",
    image: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&q=80",
    category: "Wildlife",
    desc: "Sri Lanka's most famous wildlife reserve with the highest density of leopards in the world. Also home to elephants, crocodiles, and hundreds of bird species.",
    highlights: ["Leopard sightings", "Elephant herds", "Bird watching", "Jeep safaris"],
    bestTime: "February – July",
  },
  {
    name: "Nuwara Eliya",
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=800&q=80",
    category: "Nature",
    desc: "Known as 'Little England', this cool hill station is surrounded by tea plantations, waterfalls, and colonial-era architecture.",
    highlights: ["Tea factory tours", "Gregory Lake", "Horton Plains", "Colonial architecture"],
    bestTime: "March – May",
  },
  {
    name: "Arugam Bay",
    image: "https://images.unsplash.com/photo-1559628233-100c798642d0?w=800&q=80",
    category: "Beach",
    desc: "Sri Lanka's surfing capital on the east coast. World-class waves, laid-back vibes, and stunning lagoons make this a must-visit.",
    highlights: ["World-class surfing", "Pottuvil Lagoon", "Elephant safari", "Laid-back atmosphere"],
    bestTime: "May – October",
  },
];

const categoryColors = {
  Cultural: '#8e44ad',
  Nature: '#27ae60',
  Beach: '#2980b9',
  Wildlife: '#e67e22',
};

const Destinations = ({ onNavigate }) => {
  return (
    <div className="destinations-page">
      <div className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <h1>Destinations</h1>
          <p>Explore the most beautiful places in Sri Lanka</p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="section-title">
            <h2>Top Sri Lanka Destinations</h2>
            <div className="divider" />
            <p>From ancient ruins to pristine beaches, Sri Lanka has something for every traveler</p>
          </div>

          <div className="dest-full-grid">
            {allDestinations.map((dest, i) => (
              <div key={i} className="dest-full-card">
                <div className="dest-full-image">
                  <img src={dest.image} alt={dest.name} loading="lazy" />
                  <span
                    className="dest-category-badge"
                    style={{ background: categoryColors[dest.category] }}
                  >
                    {dest.category}
                  </span>
                </div>
                <div className="dest-full-body">
                  <h3>{dest.name}</h3>
                  <p>{dest.desc}</p>
                  <div className="dest-highlights">
                    {dest.highlights.map((h, j) => (
                      <span key={j} className="dest-highlight">📍 {h}</span>
                    ))}
                  </div>
                  <div className="dest-best-time">
                    🗓 Best time to visit: <strong>{dest.bestTime}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="dest-cta">
            <h2>Ready to Visit These Amazing Places?</h2>
            <p>Browse our tour packages that include these destinations</p>
            <button className="btn btn-primary" onClick={() => onNavigate('packages')}>
              View Tour Packages
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Destinations;
