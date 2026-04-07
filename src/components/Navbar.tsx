import { useState, useEffect } from 'react';

interface NavbarProps {
  onMobileMenuToggle?: () => void;
}

export default function Navbar({ onMobileMenuToggle }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
    onMobileMenuToggle?.();
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#" className="nav-logo">
          <span className="nav-logo-icon">✈</span>
          Wanderlust
        </a>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <a href="#destinos" className="nav-link" onClick={closeMobile}>Destinos</a>
          <a href="#experiencias" className="nav-link" onClick={closeMobile}>Experiencias</a>
          <a href="#viaje-destacado" className="nav-link" onClick={closeMobile}>Viajes</a>
          <a href="#testimonios" className="nav-link" onClick={closeMobile}>Testimonios</a>
          <a href="#contacto" className="nav-cta" onClick={closeMobile}>Reservar Ahora</a>
        </div>

        <button
          className={`nav-mobile-toggle ${mobileOpen ? 'active' : ''}`}
          onClick={toggleMobile}
          aria-label="Abrir menú"
          id="mobile-menu-toggle"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
