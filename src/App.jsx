import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import CustomCursor from './components/CustomCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import PageTransition from './components/PageTransition.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import BookingPage from './pages/BookingPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PortalLogin from './pages/PortalLogin.jsx';
import SoundforcePortal from './pages/soundforce-portal.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <>
      <CustomCursor />

      {/* Subtle Background Watermark Logo */}
      <div style={{
        position: 'fixed',
        top: '50%',
        right: '2vw',
        transform: 'translateY(-50%)',
        opacity: 0.03,
        pointerEvents: 'none',
        zIndex: 50,
        height: '85vh',
        maxWidth: '50vw',
        display: 'flex',
        alignItems: 'center',
      }}>
        <img
          src="/logoSEMBER.svg"
          alt=""
          style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
        />
      </div>

      <ScrollToTop />
      <PageTransition />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
