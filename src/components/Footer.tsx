export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="nav-logo">
              <span className="nav-logo-icon">✈</span>
              Wanderlust
            </a>
            <p>
              Creando experiencias de viaje inolvidables desde 2011. Tu aventura
              comienza aquí, con los mejores destinos y el mejor servicio.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="YouTube">🎬</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Destinos</h4>
            <a href="#destinos">Centroamérica</a>
            <a href="#destinos">Sudamérica</a>
            <a href="#destinos">Europa</a>
            <a href="#destinos">Asia</a>
            <a href="#destinos">África</a>
          </div>

          <div className="footer-col">
            <h4>Experiencias</h4>
            <a href="#experiencias">Aventura</a>
            <a href="#experiencias">Cultural</a>
            <a href="#experiencias">Gastronomía</a>
            <a href="#experiencias">Ecoturismo</a>
            <a href="#experiencias">Lujo</a>
          </div>

          <div className="footer-col">
            <h4>Empresa</h4>
            <a href="#">Sobre Nosotros</a>
            <a href="#">Blog de Viajes</a>
            <a href="#">Trabaja con Nosotros</a>
            <a href="#">Términos y Condiciones</a>
            <a href="#">Política de Privacidad</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} Wanderlust. Todos los derechos reservados.</span>
          <span>
            Hecho con ❤️ para los amantes del viaje
          </span>
        </div>
      </div>
    </footer>
  );
}
