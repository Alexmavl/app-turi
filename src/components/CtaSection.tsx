import { useState } from 'react';

export default function CtaSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="cta-section" id="contacto">
      <div className="container">
        <div className="cta-content fade-in">
          <span className="section-label">Newsletter</span>
          <h2 className="section-title">¿Listo para tu próxima aventura?</h2>
          <p className="section-subtitle">
            Suscríbete y recibe las mejores ofertas de viajes, guías exclusivas y
            descuentos especiales directamente en tu correo.
          </p>

          <form className="cta-form" onSubmit={handleSubmit} id="newsletter-form">
            <input
              type="email"
              className="cta-input"
              placeholder="Tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Correo electrónico"
              id="newsletter-email"
            />
            <button type="submit" className="cta-submit" id="newsletter-submit">
              {submitted ? '¡Suscrito! ✓' : 'Suscribirse'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
