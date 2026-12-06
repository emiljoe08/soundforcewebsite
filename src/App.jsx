import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <main id="main-content" className="sf-container" style={{ paddingTop: '140px', paddingBottom: '120px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em', marginBottom: '16px' }}>
        Page not found
      </h1>
      <p style={{ color: 'var(--ink-muted)', maxWidth: '48ch', marginBottom: '28px' }}>
        The page you requested does not exist. Head back to SoundForce Audios or book an installation slot directly.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/booking" className="btn-secondary">Book Installation</Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}
