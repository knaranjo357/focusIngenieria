import React, { useEffect, useMemo, useRef, useState, useId } from 'react';
import { Shield, Wifi, Brain, Bone as Drone, Building, Zap, Truck, GraduationCap, Heart, Factory, X, ArrowRight } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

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

/* ───────────────────────── Modal accesible (robusto) ───────────────────────── */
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
  const lastActive = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // lock scroll sin “saltos” + restaurar foco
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

    document.body.style.overflow = 'hidden';
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    const id = window.setTimeout(() => {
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

  // ESC + focus trap
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault(); onClose();
      }
      if (e.key === 'Tab' && contentRef.current) {
        const fs = getFocusable(contentRef.current);
        if (!fs.length) return;
        const [first, last] = [fs[0], fs[fs.length - 1]];
        const active = document.activeElement as HTMLElement;
        if (e.shiftKey) {
          if (active === first || !contentRef.current.contains(active)) { e.preventDefault(); last.focus(); }
        } else {
          if (active === last || !contentRef.current.contains(active)) { e.preventDefault(); first.focus(); }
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
        'fixed inset-0 z-[100] grid place-items-center p-4 sm:p-6',
        'pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]'
      )}
    >
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onMouseDown={(e) => { if (e.target === overlayRef.current) onClose(); }}
      />
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-[101] w-full max-w-3xl rounded-2xl',
          'bg-white/95 dark:bg-slate-900/95 shadow-2xl ring-1 ring-slate-200 dark:ring-slate-800',
          'backdrop-blur supports-[backdrop-filter]:bg-white/80 supports-[backdrop-filter]:dark:bg-slate-900/80',
          'max-h-[85vh] overflow-hidden animate-fade-in-up focus:outline-none',
          className
        )}
      >
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="max-h-[inherit] overflow-y-auto overscroll-contain [webkit-overflow-scrolling:touch]">
          {title ? <h2 id={titleId} className="sr-only">{title}</h2> : null}
          {children}
        </div>
      </div>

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
type ServiceItem = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  href: string;
  color: string; // tailwind gradient: from-... to-...
  features: string[];
};
const services: ServiceItem[] = [
  {
    icon: Shield,
    title: 'SAC – Smart Security',
    description: 'Videovigilancia, control de accesos, detección de incendios y centros de control listos para operar 24/7.',
    href: '/servicios/sac',
    color: 'from-blue-500 to-cyan-500',
    features: ['Videovigilancia urbana', 'Centros de control', 'Control de accesos', 'Integración CAD']
  },
  {
    icon: Wifi,
    title: 'MET – City Solutions',
    description: 'Zonas WiFi, telecom, tráfico inteligente y alumbrado eficiente para ciudades conectadas.',
    href: '/servicios/met',
    color: 'from-cyan-500 to-green-500',
    features: ['Zonas WiFi', 'Backbone telecom', 'Tráfico inteligente', 'Alumbrado LED']
  },
  {
    icon: Brain,
    title: 'SIAC – Smart Innovation',
    description: 'Desarrollo de software, cloud, ciberseguridad y analítica/IA aplicadas a operaciones.',
    href: '/servicios/siac',
    color: 'from-green-500 to-emerald-500',
    features: ['Software a medida', 'Soluciones cloud', 'Ciberseguridad', 'Analítica/IA']
  },
  {
    icon: Drone,
    title: 'UAS – SkyGuard',
    description: 'Drones para inspección y monitoreo, y soluciones antidrones para entornos críticos.',
    href: '/servicios/uas',
    color: 'from-emerald-500 to-teal-500',
    features: ['Inspección con drones', 'Monitoreo ambiental', 'Soluciones antidrones', 'Operaciones certificadas']
  }
];

type IndustryItem = { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; name: string; description: string; };
const industries: IndustryItem[] = [
  { icon: Building, name: 'Gobiernos locales', description: 'Soluciones para administraciones públicas' },
  { icon: Shield,   name: 'Seguridad y policía', description: 'Sistemas para fuerzas de seguridad' },
  { icon: Zap,      name: 'Utilities',           description: 'Empresas de servicios públicos' },
  { icon: Truck,    name: 'Transporte',          description: 'Movilidad y logística' },
  { icon: GraduationCap, name: 'Educación',      description: 'Instituciones educativas' },
  { icon: Heart,    name: 'Salud',               description: 'Centros médicos y hospitalarios' },
  { icon: Factory,  name: 'Industria',           description: 'Sector manufacturero y productivo' }
];

/* ───────────────────────── Subcomponentes ───────────────────────── */
const FeaturePill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-800 px-3 py-1 text-xs text-slate-700 dark:text-slate-300 bg-white/70 dark:bg-slate-900/60 backdrop-blur">
    {children}
  </span>
);

const ServiceCard: React.FC<{ item: ServiceItem; onOpen: (s: ServiceItem) => void }> = ({ item, onOpen }) => {
  const Icon = item.icon;
  const titleId = useId();

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative rounded-3xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
      aria-labelledby={titleId}
    >
      {/* Borde degradado */}
      <div className={cn('p-[1px] rounded-3xl bg-gradient-to-br', item.color, 'from-60% to-90%')}>
        <Card className="h-full rounded-[inherit] overflow-hidden transition-all duration-300 bg-white/90 dark:bg-slate-900/90 ring-1 ring-slate-200/60 dark:ring-slate-800/60 backdrop-blur-sm group-hover:shadow-2xl group-hover:-translate-y-0.5">
          <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {/* brillo leve */}
            <div className="absolute -inset-1 rounded-[inherit] bg-gradient-to-tr from-white/20 via-transparent to-white/10" />
          </div>

          <CardHeader className="pb-4">
            <div className={cn('inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r text-white mb-6 transition-transform duration-300 group-hover:scale-110', item.color)}>
              <Icon className="h-8 w-8" aria-hidden="true" />
            </div>
            <CardTitle id={titleId} className="text-2xl mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
              {item.title}
            </CardTitle>
            <CardDescription className="text-lg mb-6">
              {item.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2 mb-6">
              {item.features.map((f, i) => (
                <FeaturePill key={i}>{f}</FeaturePill>
              ))}
            </div>

            <div className="flex justify-end">
              <span className="inline-flex items-center text-cyan-700 dark:text-cyan-300 font-medium">
                Vista rápida
                <ArrowRight className="ml-2 h-4 w-4 translate-x-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </button>
  );
};

const IndustryCard: React.FC<{ item: IndustryItem }> = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="group relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-emerald-500/0 group-hover:from-cyan-500/10 group-hover:to-emerald-500/10 transition-colors" />
      <div className="relative flex flex-col items-center text-center">
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-cyan-100 dark:group-hover:bg-cyan-900/40 transition-colors mb-4">
          <Icon className="h-6 w-6 text-slate-600 dark:text-slate-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors" />
        </div>
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
          {item.name}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {item.description}
        </p>
      </div>
    </div>
  );
};

/* ───────────────────────── Página principal ───────────────────────── */
export const ServicesIndex: React.FC = () => {
  const [active, setActive] = useState<ServiceItem | null>(null);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero con glow + grid sutil */}
      <section className="relative py-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          {/* Radial glow */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] bg-gradient-to-br from-cyan-500/25 via-emerald-400/20 to-transparent rounded-full blur-3xl" />
          {/* Grid sutil */}
          <div className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25]" style={{
            backgroundImage:
              'linear-gradient(to right, rgba(100,116,139,.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }} />
        </div>

        <Container>
          <div className="relative text-center mb-10">
            <Badge className="mb-4 bg-white/70 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 backdrop-blur border border-slate-200/60 dark:border-slate-700">
              Portafolio de servicios
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              Soluciones integrales para{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                retos reales
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed">
              Diseñamos e integramos tecnología para seguridad, conectividad, energía y operaciones.
              Seleccionamos plataformas y equipos con criterio de ingeniería, y los dejamos <strong>listos para operar</strong>.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-4">
            {services.map((s, i) => (
              <ServiceCard key={i} item={s} onOpen={setActive} />
            ))}
          </div>
        </Container>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Explorar por industria
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Experiencia sectorial que garantiza soluciones específicas para cada contexto operativo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {industries.map((ind, i) => (
              <IndustryCard key={i} item={ind} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <a href="/contacto" aria-label="Hablar con un especialista">Hablar con un especialista</a>
            </Button>
          </div>
        </Container>
      </section>

      {/* Modal de “Vista rápida” del servicio */}
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
        {active && (
          <>
            {/* Header */}
            <div className="p-6 pb-4">
              <div className="flex items-center gap-3">
                <div className={cn('inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r text-white', active.color)}>
                  {React.createElement(active.icon, { className: 'h-6 w-6' })}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {active.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Vista rápida</p>
                </div>
              </div>
              <p className="mt-4 text-slate-700 dark:text-slate-300">{active.description}</p>
            </div>

            {/* Body */}
            <div className="px-6 pb-2">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Qué incluye</h4>
              <div className="flex flex-wrap gap-2">
                {active.features.map((f, i) => (
                  <FeaturePill key={i}>{f}</FeaturePill>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 mt-4 flex flex-col-reverse sm:flex-row justify-end gap-2">
              <Button variant="outline" onClick={() => setActive(null)}>Cerrar</Button>
              <Button asChild>
                <a href={active.href} aria-label={`Ver ${active.title} completo`}>Ver unidad completa</a>
              </Button>
            </div>
          </>
        )}
      </Modal>

      {/* Animaciones si no existen globalmente */}
      <style>{`
        @keyframes fade-in { from{opacity:0} to{opacity:1} }
        @keyframes fade-in-up { from{opacity:0; transform:translateY(6px)} to{opacity:1; transform:translateY(0)} }
        .animate-fade-in { animation: fade-in .15s ease-out both; }
        .animate-fade-in-up { animation: fade-in-up .2s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in, .animate-fade-in-up { animation: none !important; }
        }
      `}</style>
    </div>
  );
};
