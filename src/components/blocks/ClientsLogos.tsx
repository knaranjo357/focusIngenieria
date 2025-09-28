import React, { useMemo, useState } from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/button';

export type ClientLogoItem = {
  name: string;
  logo: string;
  href?: string;      // enlace opcional a la organización
  width?: number;     // dimensiones sugeridas para reservar espacio (previene CLS)
  height?: number;
};

type ClientsLogosProps = {
  title?: string;
  subtitle?: string;
  clients?: ClientLogoItem[];
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
};

/** Utilidad para detectar si el href es externo */
const isExternal = (href?: string) =>
  !!href && /^(https?:)?\/\//i.test(href);

/** Iniciales para fallback (p.ej. “Alcaldía de Bucaramanga” → “AB”) */
const initialsOf = (name: string) => {
  const words = name
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  if (!words.length) return '∎';
  const [w1, w2] = words;
  const i1 = w1?.[0]?.toUpperCase() ?? '';
  const i2 = w2?.[0]?.toUpperCase() ?? '';
  return (i1 + (i2 || '')).slice(0, 2);
};

/** Tile de logo con skeleton, lazy-load y fallback a iniciales */
const LogoTile: React.FC<{ client: ClientLogoItem }> = ({ client }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const content = (
    <div
      className={[
        'group relative flex items-center justify-center',
        'rounded-2xl p-4 md:p-5',
        'bg-white/70 dark:bg-slate-700/60',
        'ring-1 ring-slate-200 dark:ring-slate-700',
        'shadow-sm hover:shadow-md transition-all duration-300',
        'grayscale hover:grayscale-0 opacity-90 hover:opacity-100',
      ].join(' ')}
      title={client.name}
      aria-label={client.name}
    >
      {/* Skeleton */}
      {!loaded && !error && (
        <div
          className="absolute inset-3 rounded-xl animate-pulse bg-slate-200/60 dark:bg-slate-600/50"
          aria-hidden="true"
        />
      )}

      {/* Fallback a iniciales si hay error de carga */}
      {error ? (
        <div
          className="relative z-10 flex h-12 w-24 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-600 text-slate-600 dark:text-slate-200 font-semibold tracking-wide"
          role="img"
          aria-label={`Logo no disponible de ${client.name}`}
        >
          {initialsOf(client.name)}
        </div>
      ) : (
        // Imagen
        <img
          src={client.logo}
          alt={`Logo de ${client.name}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          width={client.width ?? 160}
          height={client.height ?? 80}
          className={[
            'relative z-10',
            'max-h-12 md:max-h-14 w-auto object-contain',
            loaded ? 'opacity-100' : 'opacity-0',
            'transition-opacity duration-300',
            'select-none',
          ].join(' ')}
          draggable={false}
        />
      )}

      {/* Nombre accesible para lectores de pantalla */}
      <span className="sr-only">{client.name}</span>
    </div>
  );

  // Envolver en <a> si hay href
  return client.href ? (
    <a
      href={client.href}
      target={isExternal(client.href) ? '_blank' : undefined}
      rel={isExternal(client.href) ? 'noopener noreferrer' : undefined}
      aria-label={`Ir al sitio de ${client.name}`}
      className="block"
    >
      {content}
    </a>
  ) : (
    content
  );
};

// Valores por defecto (reemplaza por tus logos reales y enlaces)
const DEFAULT_CLIENTS: ClientLogoItem[] = [
  {
    name: 'Alcaldía de Bucaramanga',
    logo:
      'https://tse4.mm.bing.net/th/id/OIP.ayGOxsM8F168_WPcVnjeCAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Alcaldía de Floridablanca',
    logo:
      'https://th.bing.com/th/id/OIP.MaDdVes-H0P7Fn1q4eWO3AHaHa?w=188&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    name: 'EPM Telecomunicaciones',
    logo:
      'https://th.bing.com/th/id/OIP.mHRI1-EvW77fRuCkchOYHAHaEU?w=275&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    name: 'Universidad Pontificia Bolivariana',
    logo:
      'https://th.bing.com/th/id/OIP.svMQP5eYox9xDSwAJunXawHaDG?w=297&h=146&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    name: 'Policía Nacional',
    logo:
      'https://tse2.mm.bing.net/th/id/OIP.bAljvsun3T2AZtKvP88K-QHaHi?pid=ImgDet&w=184&h=186&c=7&dpr=1,3&o=7&rm=3',
  },
  {
    name: 'Empresas Públicas de Medellín',
    logo:
      'https://th.bing.com/th/id/OIP.NDqrkkM4tuQE7G9YFEBqsQHaDt?w=349&h=174&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
];

export const ClientsLogos: React.FC<ClientsLogosProps> = ({
  title = 'Clientes y Aliados',
  subtitle = 'Organizaciones que confían en nuestras soluciones tecnológicas',
  clients = DEFAULT_CLIENTS,
  ctaHref = '/contacto',
  ctaLabel = 'Conversemos sobre tu proyecto',
  className,
}) => {
  // Evitar logos duplicados por nombre (limpieza rápida)
  const uniqueClients = useMemo(() => {
    const seen = new Set<string>();
    return clients.filter((c) => {
      const key = c.name.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [clients]);

  return (
    <section
      className={[
        'py-20 bg-slate-50 dark:bg-slate-800',
        className || '',
      ].join(' ')}
    >
      <Container>
        {/* Encabezado */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Grid de logos */}
        <div
          className={[
            'grid gap-6 sm:gap-8',
            'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
            'items-center',
          ].join(' ')}
        >
          {uniqueClients.map((client, idx) => (
            <LogoTile client={client} key={`${client.name}-${idx}`} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            ¿Tu organización necesita soluciones tecnológicas integrales?
          </p>
          <div className="mt-6 inline-block">
            <Button size="lg" asChild>
              <a
                href={ctaHref}
                aria-label="Ir a la página de contacto"
                className="no-underline"
              >
                {ctaLabel}
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
