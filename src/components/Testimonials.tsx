interface Testimonial {
  id: number;
  name: string;
  initials: string;
  location: string;
  text: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María González',
    initials: 'MG',
    location: 'Ciudad de México',
    text: 'Una experiencia increíble. El tour por Tikal superó todas mis expectativas. Los guías fueron excepcionales y la organización impecable.',
    stars: 5,
  },
  {
    id: 2,
    name: 'Carlos Ramírez',
    initials: 'CR',
    location: 'Buenos Aires, Argentina',
    text: 'El viaje a los cenotes fue mágico. Cada detalle fue cuidadosamente planificado. Definitivamente repetiré con Wanderlust.',
    stars: 5,
  },
  {
    id: 3,
    name: 'Ana Martínez',
    initials: 'AM',
    location: 'Madrid, España',
    text: 'La mejor decisión que tomé fue reservar el paquete de selva y cascadas. Viví momentos únicos que llevaré siempre en mi corazón.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonios">
      <div className="container">
        <div className="testimonials-header fade-in">
          <span className="section-label">Testimonios</span>
          <h2 className="section-title">Lo que dicen nuestros viajeros</h2>
          <p className="section-subtitle">
            Miles de personas ya han vivido aventuras inolvidables con nosotros.
          </p>
        </div>

        <div className="testimonials-grid stagger-children">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card" id={`testimonial-${t.id}`}>
              <span className="testimonial-quote">"</span>
              <div className="testimonial-stars">
                {Array.from({ length: t.stars }, (_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-author-info">
                  <h4>{t.name}</h4>
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
