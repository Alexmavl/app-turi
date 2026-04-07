interface Experience {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    icon: '🏔️',
    title: 'Aventura Extrema',
    description:
      'Senderismo, escalada, parapente y más. Desafía tus límites en los paisajes más espectaculares del planeta.',
  },
  {
    id: 2,
    icon: '🏛️',
    title: 'Inmersión Cultural',
    description:
      'Sumérgete en tradiciones milenarias, visita templos sagrados y descubre la historia viva de cada destino.',
  },
  {
    id: 3,
    icon: '🍽️',
    title: 'Gastronomía Local',
    description:
      'Saborea la auténtica cocina local con tours gastronómicos, clases de cocina y mercados tradicionales.',
  },
  {
    id: 4,
    icon: '🐠',
    title: 'Vida Marina',
    description:
      'Buceo, snorkel y avistamiento de fauna marina en los arrecifes y ecosistemas más diversos del mundo.',
  },
  {
    id: 5,
    icon: '🌿',
    title: 'Ecoturismo',
    description:
      'Viaja de forma sostenible, conecta con la naturaleza y contribuye a la conservación del medio ambiente.',
  },
  {
    id: 6,
    icon: '✨',
    title: 'Lujo & Bienestar',
    description:
      'Retiros de spa, yoga frente al mar y alojamientos exclusivos para relajar cuerpo y mente.',
  },
];

export default function Experiences() {
  return (
    <section className="experiences" id="experiencias">
      <div className="container">
        <div className="experiences-header fade-in">
          <span className="section-label">Experiencias Únicas</span>
          <h2 className="section-title">Más que un viaje, una transformación</h2>
          <p className="section-subtitle">
            Cada experiencia está diseñada para crear recuerdos que durarán toda
            la vida.
          </p>
        </div>

        <div className="experiences-grid stagger-children">
          {experiences.map((exp) => (
            <div key={exp.id} className="exp-card" id={`exp-${exp.id}`}>
              <div className="exp-icon">{exp.icon}</div>
              <h3>{exp.title}</h3>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
