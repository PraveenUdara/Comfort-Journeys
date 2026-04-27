import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Destinations from './pages/Destinations';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [bookedPackage, setBookedPackage] = useState(null);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBook = (pkg) => {
    setBookedPackage(pkg);
    navigate('contact');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} onBook={handleBook} />;
      case 'packages':
        return <Packages onBook={handleBook} />;
      case 'destinations':
        return <Destinations onNavigate={navigate} />;
      case 'about':
        return <About onNavigate={navigate} />;
      case 'contact':
        return <Contact bookedPackage={bookedPackage} onClearBooking={() => setBookedPackage(null)} />;
      default:
        return <Home onNavigate={navigate} onBook={handleBook} />;
    }
  };

  return (
    <div className="app">
      <Navbar onNavigate={navigate} currentPage={currentPage} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;
