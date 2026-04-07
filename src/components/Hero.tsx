import heroImg from '../assets/hero-beach.png';

export default function Hero() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${2 + Math.random() * 4}px`,
    duration: `${8 + Math.random() * 12}s`,
    delay: `${Math.random() * 8}s`,
    opacity: 0.2 + Math.random() * 0.4,
  }));

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg">
        <img src={heroImg} alt="Playa paradisíaca tropical" />
      </div>
      <div className="hero-overlay"></div>

      <div className="hero-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Descubre destinos únicos
        </div>

        <h1>
          Vive la <em>aventura</em><br />
          que siempre soñaste
        </h1>

        <p className="hero-description">
          Explora los rincones más espectaculares del mundo. Desde playas
          paradisíacas hasta templos ancestrales, cada viaje es una historia
          por descubrir.
        </p>

        <div className="hero-actions">
          <a href="#destinos" className="btn-primary" id="explore-btn">
            Explorar Destinos
            <span>→</span>
          </a>
          <a href="#viaje-destacado" className="btn-outline" id="plan-btn">
            Planificar Viaje
          </a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <div className="hero-stat-number">150+</div>
          <div className="hero-stat-label">Destinos</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-number">12K+</div>
          <div className="hero-stat-label">Viajeros felices</div>
        </div>
        <div className="hero-stat">
          <div className="hero-stat-number">98%</div>
          <div className="hero-stat-label">Satisfacción</div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-mouse"></div>
        <span>SCROLL</span>
      </div>
    </section>
  );
}
