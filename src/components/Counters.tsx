import { useRef } from 'react';
import { useCountUp } from '../hooks/useAnimations';

interface CounterItemProps {
  target: number;
  suffix: string;
  label: string;
}

function CounterItem({ target, suffix, label }: CounterItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  useCountUp(ref, target, 2000, suffix);

  return (
    <div className="counter-item">
      <div className="counter-number" ref={ref}>
        0{suffix}
      </div>
      <div className="counter-label">{label}</div>
    </div>
  );
}

const counters = [
  { target: 150, suffix: '+', label: 'Destinos Disponibles' },
  { target: 12500, suffix: '+', label: 'Viajeros Satisfechos' },
  { target: 98, suffix: '%', label: 'Tasa de Satisfacción' },
  { target: 15, suffix: '+', label: 'Años de Experiencia' },
];

export default function Counters() {
  return (
    <section className="counter-section">
      <div className="container">
        <div className="counter-grid fade-in">
          {counters.map((c, i) => (
            <CounterItem
              key={i}
              target={c.target}
              suffix={c.suffix}
              label={c.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
