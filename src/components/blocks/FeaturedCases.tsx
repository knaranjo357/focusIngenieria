import React, { useEffect, useMemo, useRef, useState, useId } from 'react';
import { ArrowRight, MapPin, TrendingUp, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Container } from '../layout/Container';

/* ───────────────────────── helpers ───────────────────────── */
function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
function getFocusable(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));
}

/* ───────────────────────── Modal (sin librerías) ───────────────────────── */
type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
};

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, className }) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const lastActive = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // montar portal destino
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // lock scroll robusto + evitar salto por scrollbar + restaurar foco/scroll
  useEffect(() => {
    if (!open) return;
    lastActive.current = (document.activeElement as HTMLElement) ?? null;

    const prev = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    const scrollY = window.scrollY;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;

    // bloquea scroll y estabiliza layout
    document.body.style.overflow = 'hidden';
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    // fix iOS: lock con position fixed
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    // enfocar contenedor al abrir
    const id = window.setTimeout(() => {
      // si hay un elemento enfocable dentro, enfócalo; si no, el contenedor
      const focusables = contentRef.current ? getFocusable(contentRef.current) : [];
      (focusables[0] ?? contentRef.current)?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.paddingRight;
      document.body.style.position = prev.position;
      document.body.style.top = prev.top;
      document.body.style.width = prev.width;
      window.clearTimeout(id);
      window.scrollTo(0, scrollY);
      lastActive.current?.focus?.();
    };
  }, [open]);

  // cerrar con ESC y atrapar TAB
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && contentRef.current) {
        const focusables = getFocusable(contentRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement;
        if (e.shiftKey) {
          if (active === first || !contentRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !contentRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      aria-hidden={!open}
      className={cn(
        'fixed inset-0 z-[100]',
        // margen respirable y safe-areas móviles
        'p-4 sm:p-6',
        'pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]',
        // centro absoluto
        'grid place-items-center'
      )}
    >
      {/* overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onMouseDown={(e) => {
          // cierra sólo si haces click directamente sobre el overlay
          if (e.target === overlayRef.current) onClose();
        }}
      />

      {/* content */}
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          // tamaño seguro + límites estrictos
          'relative z-[101] w-full max-w-3xl',
          'rounded-2xl bg-white dark:bg-slate-900 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800',
          // evita que el contenedor crezca más que la pantalla
          'max-h-[85vh] overflow-hidden',
          // anima entrada
          'animate-fade-in-up focus:outline-none',
          className
        )}
      >
        {/* botón cerrar siempre visible */}
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <X className="h-4 w-4" />
        </button>

        {/* scroller interno: todo el contenido hace scroll, el close se queda fijo */}
        <div
          ref={scrollerRef}
          className={cn(
            'max-h-[inherit] overflow-y-auto overscroll-contain',
            // inercia suave en iOS
            '[webkit-overflow-scrolling:touch]'
          )}
        >
          {/* si hay título, exponlo para aria-labelledby */}
          {title ? (
            <h2 id={titleId} className="sr-only">
              {title}
            </h2>
          ) : null}
          {children}
        </div>
      </div>

      {/* reduce motion opcional */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in, .animate-fade-in-up { animation: none !important; }
        }
      `}</style>
    </div>,
    document.body
  );
};

/* ───────────────────────── Tipos y datos ───────────────────────── */
type CaseCategory = 'SAC' | 'MET' | 'SIAC' | 'UAS' | 'Otros';
type CaseItem = {
  title: string;
  location: string;
  description: string;
  results: string[];
  image: string;
  imageAlt?: string;
  category: CaseCategory;
  slug: string;
  details?: string;
  highlights?: string[];
};

const cases: CaseItem[] = [
  {
    title: 'Red de videovigilancia metropolitana',
    location: 'Bucaramanga, Santander',
    description:
      'Implementación de sistema integrado de videovigilancia con analítica en tiempo real y coordinación multi-agencia.',
    results: ['40% reducción de incidentes', 'Tiempo de respuesta < 5 min', '95% uptime garantizado'],
    image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'SAC',
    slug: 'videovigilancia-metropolitana',
    details:
      'Incluye diseño de red, provisión de cámaras IP, VMS, analítica en tiempo real, integración con centrales existentes y capacitación del personal.',
    highlights: ['Analítica de comportamiento', 'Escalamiento automático', 'Matriz de SLA por zona'],
  },
  {
    title: 'Zonas WiFi de ciudad',
    location: 'Floridablanca, Santander',
    description:
      'Despliegue de infraestructura WiFi en espacios públicos con cobertura estratégica y gestión centralizada.',
    results: ['15 puntos de acceso', '10,000 usuarios/mes', '99.5% disponibilidad'],
    image: 'https://images.pexels.com/photos/5077046/pexels-photo-5077046.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'MET',
    slug: 'wifi-ciudad-floridablanca',
    details:
      'Site survey, diseño RF, control de QoS por perfil, portal cautivo y panel de observabilidad para la administración municipal.',
    highlights: ['QoS por tipo de tráfico', 'Celdas con failover', 'Monitoreo con alertas proactivas'],
  },
  {
    title: 'Centro de control unificado',
    location: 'Piedecuesta, Santander',
    description:
      'Centro de comando y control para integración de sistemas de seguridad, emergencias y servicios públicos.',
    results: ['3 dependencias integradas', '50% mejora coordinación', 'Dashboard en tiempo real'],
    image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'SIAC',
    slug: 'centro-control-piedecuesta',
    details:
      'Integración de SCADA, cámaras, radio, telefonía y mapas temáticos, con tableros operativos y de dirección.',
    highlights: ['KPI/OKR en tiempo real', 'Gestión de incidentes', 'Bitácora automática'],
  },
];

/* ───────────────────────── Subcomponentes ───────────────────────── */
const CaseImage: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  return (
    <div className={cn('relative overflow-hidden rounded-xl aspect-[16/9]', className)}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-slate-200/60 dark:bg-slate-700/40" aria-hidden="true" />
      )}
      {err ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500">
          <span className="text-sm">Imagen no disponible</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn('h-full w-full object-cover transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0')}
          onLoad={() => setLoaded(true)}
          onError={() => setErr(true)}
          draggable={false}
        />
      )}
    </div>
  );
};

const ResultRow: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center text-sm text-green-700 dark:text-green-400">
    <TrendingUp className="h-3.5 w-3.5 mr-2 shrink-0" aria-hidden="true" />
    <span>{text}</span>
  </div>
);

const CaseCard: React.FC<{ item: CaseItem; onOpen: (item: CaseItem) => void }> = ({ item, onOpen }) => {
  const alt = item.imageAlt ?? item.title;
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-2xl"
      aria-label={`Abrir detalles del caso: ${item.title}`}
    >
      <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-lg">
        <div className="relative">
          <CaseImage src={item.image} alt={alt} />
          <div className="absolute top-3 left-3">
            <Badge
              variant="secondary"
              className="bg-white/90 text-slate-900 dark:bg-slate-900/80 dark:text-slate-100 backdrop-blur-sm"
            >
              {item.category}
            </Badge>
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
            {item.title}
          </CardTitle>
          <div className="mt-1 flex items-center text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 mr-1" aria-hidden="true" />
            <span>{item.location}</span>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <CardDescription className="text-base mb-4 line-clamp-3">{item.description}</CardDescription>

          <div className="space-y-2">
            {item.results.map((r, i) => (
              <ResultRow key={i} text={r} />
            ))}
          </div>

          <div className="mt-4 inline-flex items-center text-cyan-600 dark:text-cyan-400 font-medium">
            <span>Ver detalles</span>
            <ArrowRight className="ml-2 h-4 w-4 translate-x-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>
    </button>
  );
};

/* ───────────────────────── Componente principal ───────────────────────── */
export const FeaturedCases: React.FC<{
  title?: string;
  subtitle?: string;
  items?: CaseItem[];
  className?: string;
}> = ({
  title = 'Casos Destacados',
  subtitle = 'Soluciones reales que han transformado la seguridad y conectividad de ciudades y organizaciones',
  items = cases,
  className,
}) => {
  const [active, setActive] = useState<CaseItem | null>(null);

  const uniqueItems = useMemo(() => {
    const seen = new Set<string>();
    return items.filter((c) => {
      const key = `${c.title.toLowerCase().trim()}|${c.location.toLowerCase().trim()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [items]);

  return (
    <section className={cn('py-20 bg-slate-50 dark:bg-slate-800', className)} aria-labelledby="fc-title">
      <Container>
        <div className="text-center mb-16">
          <h2 id="fc-title" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            {title}
          </h2>
          {subtitle && <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-4">
          {uniqueItems.map((item, i) => (
            <CaseCard key={`${item.slug}-${i}`} item={item} onOpen={setActive} />
          ))}
        </div>

        {/* Modal */}
        <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
          {active && (
            <>
              {/* Header */}
              <div className="p-6 pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    {active.category}
                  </Badge>
                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {active.title}
                  </h3>
                </div>
                <div className="mt-2 flex items-center text-sm text-slate-500 dark:text-slate-400">
                  <MapPin className="h-4 w-4 mr-1" aria-hidden="true" />
                  <span>{active.location}</span>
                </div>
              </div>

              {/* Media */}
              <div className="px-6">
                <CaseImage src={active.image} alt={active.imageAlt ?? active.title} className="rounded-xl" />
              </div>

              {/* Body */}
              <div className="p-6 grid gap-6 sm:grid-cols-5">
                <div className="sm:col-span-3">
                  <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Resumen</h4>
                  <p className="text-slate-600 dark:text-slate-300">{active.description}</p>

                  {active.details && (
                    <>
                      <h4 className="mt-5 text-base font-semibold text-slate-900 dark:text-slate-100">Detalles</h4>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">{active.details}</p>
                    </>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Resultados</h4>
                  <div className="space-y-2">
                    {active.results.map((r, i) => (
                      <ResultRow key={i} text={r} />
                    ))}
                  </div>

                  {active.highlights?.length ? (
                    <>
                      <h4 className="mt-5 text-base font-semibold text-slate-900 dark:text-slate-100">Highlights</h4>
                      <ul className="mt-2 list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
                        {active.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 pb-6 flex flex-col-reverse sm:flex-row justify-end gap-2">
                <Button variant="outline" onClick={() => setActive(null)}>Cerrar</Button>
                <Button asChild>
                  <a href="/contacto" aria-label="Hablar con un asesor">Hablar con un asesor</a>
                </Button>
              </div>
            </>
          )}
        </Modal>
      </Container>

      {/* animaciones si no las tienes globalmente */}
      <style>{`
        @keyframes fade-in { from{opacity:0} to{opacity:1} }
        @keyframes fade-in-up { from{opacity:0; transform:translateY(6px)} to{opacity:1; transform:translateY(0)} }
        .animate-fade-in { animation: fade-in .15s ease-out both; }
        .animate-fade-in-up { animation: fade-in-up .2s ease-out both; }
      `}</style>
    </section>
  );
};
