import React from 'react';
import { CheckCircle, Layers, Shield, Headphones, type LucideIcon } from 'lucide-react';
import { Container } from '../layout/Container';

type DifferentiatorItem = {
  icon?: LucideIcon;
  title: string;
  description: string;
  colorClass?: string; // Tailwind text-* class para el icono
};

type DifferentiatorsProps = {
  title?: string;
  subtitle?: string;
  items?: DifferentiatorItem[];
  supportNote?: string;
  className?: string;
};

const DEFAULT_ITEMS: DifferentiatorItem[] = [
  {
    icon: CheckCircle,
    title: 'Llave en mano',
    description: 'diseño → suministro → implementación → operación',
    colorClass: 'text-green-500',
  },
  {
    icon: Layers,
    title: 'Integración total',
    description: 'seguridad + movilidad + energía + cloud + IA',
    colorClass: 'text-cyan-500',
  },
  {
    icon: Shield,
    title: 'Continuidad',
    description: 'SLA claros, soporte en campo y remoto',
    colorClass: 'text-purple-500',
  },
];

/** Tarjeta de diferencial con microinteracciones, accesible y sin CLS */
const FeatureCard: React.FC<{ item: DifferentiatorItem; index: number }> = ({ item, index }) => {
  const Icon = item.icon ?? CheckCircle;
  return (
    <li
      className={[
        'group relative isolate rounded-3xl',
        'bg-white dark:bg-slate-800/70',
        'ring-1 ring-slate-200/70 dark:ring-slate-700/60',
        'shadow-sm hover:shadow-md transition-all duration-300',
        'p-6 sm:p-7 text-center',
        'hover:-translate-y-0.5',
      ].join(' ')}
      // leve animación escalonada
      style={{ animation: 'fadeInUp .28s ease-out both', animationDelay: `${index * 60}ms` }}
    >
      {/* halo decorativo sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, rgba(34,211,238,0.08) 0%, rgba(34,211,238,0) 60%)',
        }}
      />
      <div className="relative flex justify-center mb-5">
        <div
          className={[
            'inline-flex items-center justify-center',
            'h-14 w-14 rounded-2xl',
            'bg-slate-50 dark:bg-slate-900/60',
            'ring-1 ring-slate-200 dark:ring-slate-700',
            'shadow-inner transition-transform duration-300 group-hover:scale-110',
          ].join(' ')}
        >
          <Icon className={['h-7 w-7', item.colorClass || 'text-cyan-500'].join(' ')} aria-hidden="true" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2 tracking-tight">
        {item.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
        {item.description}
      </p>
    </li>
  );
};

export const Differentiators: React.FC<DifferentiatorsProps> = ({
  title = 'Nuestros Diferenciales',
  subtitle = 'Lo que nos hace únicos en el mercado de integración tecnológica',
  items = DEFAULT_ITEMS,
  supportNote = 'Soporte 24/7 incluido en todos nuestros proyectos',
  className,
}) => {
  return (
    <section
      className={['py-20 bg-white dark:bg-slate-900', className || ''].join(' ')}
      aria-labelledby="differentiators-title"
    >
      <Container>
        {/* Encabezado */}
        <div className="text-center mb-14">
          <h2
            id="differentiators-title"
            className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Grid de diferenciales */}
        <ul
          role="list"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          aria-describedby="differentiators-desc"
        >
          {items.map((item, idx) => (
            <FeatureCard item={item} index={idx} key={`${item.title}-${idx}`} />
          ))}
        </ul>
        <span id="differentiators-desc" className="sr-only">
          Lista de diferenciales de la empresa
        </span>

        {/* Bloque adicional */}
        <div className="mt-16">
          <div
            className={[
              'mx-auto max-w-4xl rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden',
              'bg-gradient-to-r from-cyan-50 to-green-50 dark:from-cyan-900/20 dark:to-green-900/20',
              'ring-1 ring-slate-200/70 dark:ring-slate-700/60',
            ].join(' ')}
            style={{ animation: 'fadeIn .25s ease-out both', animationDelay: `${items.length * 60}ms` }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-0 h-48 w-48 rounded-full blur-2xl opacity-30"
              style={{ background: 'radial-gradient(closest-side, rgba(34,211,238,.25), transparent)' }}
            />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Experiencia Integral en Cada Proyecto
            </h3>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Diseñamos ecosistemas tecnológicos completos, los integramos con tu infraestructura y garantizamos su
              operación continua con soporte especializado.
            </p>
            <div className="inline-flex items-center justify-center text-slate-700 dark:text-slate-300 font-medium">
              <Headphones className="h-5 w-5 text-cyan-500 mr-2" aria-hidden="true" />
              <span>{supportNote}</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Animaciones clave (si tu CSS global no las tiene) */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};
