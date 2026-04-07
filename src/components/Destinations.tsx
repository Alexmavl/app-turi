import destRuins from '../assets/dest-ruins.png';
import destMountains from '../assets/dest-mountains.png';
import destTown from '../assets/dest-town.png';
import destCenote from '../assets/dest-cenote.png';

interface Destination {
  id: number;
  title: string;
  location: string;
  description: string;
  tag: string;
  image: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    title: 'Tikal, Guatemala',
    location: 'Centroamérica',
    description: 'Explora las majestuosas ruinas mayas en medio de la selva tropical más densa del mundo.',
    tag: 'Cultura',
    image: destRuins,
  },
  {
    id: 2,
    title: 'Los Alpes Suizos',
    location: 'Europa',
    description: 'Paisajes de montaña espectaculares con lagos cristalinos y picos nevados.',
    tag: 'Aventura',
    image: destMountains,
  },
  {
    id: 3,
    title: 'Antigua Guatemala',
    location: 'Centroamérica',
    description: 'Calles empedradas y arquitectura colonial rodeada de volcanes imponentes.',
    tag: 'Colonial',
    image: destTown,
  },
  {
    id: 4,
    title: 'Cenotes de Yucatán',
    location: 'México',
    description: 'Sumérgete en las piscinas naturales subterráneas más impresionantes del planeta.',
    tag: 'Naturaleza',
    image: destCenote,
  },
];

export default function Destinations() {
  return (
    <section className="destinations" id="destinos">
      <div className="container">
        <div className="destinations-header fade-in">
          <span className="section-label">Destinos Populares</span>
          <h2 className="section-title">Lugares que te dejarán sin aliento</h2>
          <p className="section-subtitle">
            Descubre los destinos más fascinantes del mundo, desde ruinas
            ancestrales hasta playas de ensueño.
          </p>
        </div>

        <div className="destinations-grid stagger-children">
          {destinations.map((dest) => (
            <div key={dest.id} className="dest-card" id={`dest-${dest.id}`}>
              <img
                src={dest.image}
                alt={dest.title}
                className="dest-card-img"
                loading="lazy"
              />
              <div className="dest-card-overlay"></div>
              <span className="dest-card-tag">{dest.tag}</span>
              <div className="dest-card-content">
                <span className="dest-card-location">📍 {dest.location}</span>
                <h3 className="dest-card-title">{dest.title}</h3>
                <p className="dest-card-desc">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
