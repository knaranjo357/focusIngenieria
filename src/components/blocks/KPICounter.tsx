import React, { useRef, useEffect, useState } from 'react';
import { useCounter } from '../../hooks/useCounter';
import { Container } from '../layout/Container';

const stats = [
  { number: 210, label: 'Proyectos', suffix: '+' },
  { number: 25, label: 'Ciudades', suffix: '+' },
  { number: 20, label: 'Años de experiencia', suffix: '+' },
  { number: 50, label: 'Colaboradores', suffix: '+' }
];

export const KPICounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 bg-slate-50 dark:bg-slate-800">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Nuestros Números
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Más de dos décadas construyendo confianza y resultados medibles
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} shouldAnimate={isVisible} />
          ))}
        </div>
      </Container>
    </section>
  );
};

interface StatCardProps {
  number: number;
  label: string;
  suffix: string;
  shouldAnimate: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ number, label, suffix, shouldAnimate }) => {
  const count = useCounter(number, 2000, shouldAnimate);

  return (
    <div className="text-center">
      <div className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-2">
        <span className="bg-gradient-to-r from-cyan-500 to-green-500 bg-clip-text text-transparent">
          {count}
        </span>
        <span className="text-cyan-500">{suffix}</span>
      </div>
      <p className="text-slate-600 dark:text-slate-400 font-medium">{label}</p>
    </div>
  );
};