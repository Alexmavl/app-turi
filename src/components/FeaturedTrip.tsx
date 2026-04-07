import destWaterfall from '../assets/dest-waterfall.png';

export default function FeaturedTrip() {
  return (
    <section className="featured" id="viaje-destacado">
      <div className="container">
        <div className="featured-layout">
          <div className="featured-image fade-in-left">
            <img
              src={destWaterfall}
              alt="Cascada tropical espectacular"
              loading="lazy"
            />
            <span className="featured-image-badge">⭐ Más Popular</span>
          </div>

          <div className="featured-content fade-in-right">
            <span className="section-label">Viaje Destacado</span>
            <h2 className="section-title">
              Selva Tropical & Cascadas Escondidas
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '1rem' }}>
              Una aventura de 7 días por las selvas más vírgenes, descubriendo
              cascadas secretas, fauna exótica y comunidades indígenas.
              Incluye guías expertos y alojamiento ecológico.
            </p>

            <div className="featured-price">
              <span className="featured-price-amount">$1,299</span>
              <span className="featured-price-period">USD / persona</span>
            </div>

            <div className="featured-details">
              <div className="featured-detail">
                <div className="featured-detail-icon">📅</div>
                <div className="featured-detail-text">
                  <span className="featured-detail-label">Duración</span>
                  <span className="featured-detail-value">7 Días / 6 Noches</span>
                </div>
              </div>
              <div className="featured-detail">
                <div className="featured-detail-icon">👥</div>
                <div className="featured-detail-text">
                  <span className="featured-detail-label">Grupo</span>
                  <span className="featured-detail-value">Máx. 12 personas</span>
                </div>
              </div>
              <div className="featured-detail">
                <div className="featured-detail-icon">⭐</div>
                <div className="featured-detail-text">
                  <span className="featured-detail-label">Rating</span>
                  <span className="featured-detail-value">4.9 / 5.0</span>
                </div>
              </div>
              <div className="featured-detail">
                <div className="featured-detail-icon">🎒</div>
                <div className="featured-detail-text">
                  <span className="featured-detail-label">Dificultad</span>
                  <span className="featured-detail-value">Moderada</span>
                </div>
              </div>
            </div>

            <a href="#contacto" className="featured-cta" id="reserve-trip-btn">
              Reservar Este Viaje
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
