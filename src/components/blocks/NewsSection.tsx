import React, { useEffect, useMemo, useRef, useState, useId } from 'react';
import { Calendar, ArrowRight, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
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
function formatDateCO(dateString: string) {
  const d = new Date(`${dateString}T00:00:00`);
  const fmt = new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Bogota',
  });
  return fmt.format(d);
}

/* ───────────────────────── Modal accesible ───────────────────────── */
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

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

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
        'fixed inset-0 z-[100] grid place-items-center p-4 sm:p-6',
        'pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)]'
      )}
    >
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onMouseDown={(e) => {
          if (e.target === overlayRef.current) onClose();
        }}
      />

      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-[101] w-full max-w-3xl rounded-2xl',
          'bg-white dark:bg-slate-900 shadow-xl ring-1 ring-slate-200 dark:ring-slate-800',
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

        <div
          ref={scrollerRef}
          className="max-h-[inherit] overflow-y-auto overscroll-contain [webkit-overflow-scrolling:touch]"
        >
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
type NewsItem = {
  title: string;
  excerpt: string;
  date: string; // ISO YYYY-MM-DD
  category: string;
  image: string;
  slug: string;
};

const news: NewsItem[] = [
  {
    title: 'Implementación exitosa de sistema de videoanalítica en zona comercial',
    excerpt: 'La nueva solución de IA permite detectar aglomeraciones y comportamientos anómalos en tiempo real, mejorando la seguridad ciudadana.',
    date: '2024-01-15',
    category: 'Seguridad',
    image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'videoanalytica-zona-comercial'
  },
  {
    title: 'Expansión de cobertura WiFi gratuita en espacios públicos',
    excerpt: 'Nuevo despliegue beneficia a más de 20,000 ciudadanos diarios con acceso gratuito a internet de alta velocidad.',
    date: '2024-01-08',
    category: 'Conectividad',
    image: 'https://images.pexels.com/photos/5077046/pexels-photo-5077046.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'expansion-wifi-espacios-publicos'
  },
  {
    title: 'Certificación en ciberseguridad para infraestructuras críticas',
    excerpt: 'Focus Ingeniería obtiene nueva certificación internacional que avala sus capacidades en protección de sistemas críticos.',
    date: '2024-01-02',
    category: 'Innovación',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    slug: 'certificacion-ciberseguridad'
  }
];

/* ───────────────────────── subcomponentes ───────────────────────── */
const NewsImage: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);

  return (
    <div className={cn('relative overflow-hidden rounded-t-xl aspect-[16/9]', className)}>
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

const NewsCard: React.FC<{ article: NewsItem; onOpen: (a: NewsItem) => void }> = ({ article, onOpen }) => {
  const titleId = useId();

  return (
    <button
      type="button"
      onClick={() => onOpen(article)}
      className="group block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-xl"
      aria-labelledby={titleId}
    >
      <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-md">
        <div className="relative">
          <NewsImage src={article.image} alt={article.title} />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-white/90 text-slate-900 text-xs font-medium rounded-full backdrop-blur-sm">
              {article.category}
            </span>
          </div>
        </div>

        <CardHeader className="pb-2">
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-2">
            <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
            <time dateTime={article.date} className="whitespace-nowrap">
              {formatDateCO(article.date)}
            </time>
          </div>

          <CardTitle
            id={titleId}
            className="text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2"
          >
            {article.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-0">
          <CardDescription className="text-base mb-4 line-clamp-3">
            {article.excerpt}
          </CardDescription>

          <div className="inline-flex items-center text-cyan-600 dark:text-cyan-400 font-medium">
            <span>Ver detalles</span>
            <ArrowRight className="ml-2 h-4 w-4 translate-x-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>
    </button>
  );
};

/* ───────────────────────── componente principal ───────────────────────── */
export const NewsSection: React.FC<{
  title?: string;
  subtitle?: string;
  items?: NewsItem[];
  className?: string;
  limit?: number;
}> = ({
  title = 'Últimas Noticias',
  subtitle = 'Mantente al día con nuestros proyectos, innovaciones y logros más recientes',
  items = news,
  className,
  limit,
}) => {
  const [active, setActive] = useState<NewsItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const ordered = useMemo(() => {
    const arr = [...items].sort((a, b) => (a.date < b.date ? 1 : -1));
    return typeof limit === 'number' ? arr.slice(0, Math.max(0, limit)) : arr;
  }, [items, limit]);

  return (
    <section className={cn('py-20 bg-white dark:bg-slate-900', className)} aria-labelledby="news-title">
      <Container>
        <div className="text-center mb-16">
          <h2 id="news-title" className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {ordered.length ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {ordered.map((article) => (
              <NewsCard key={article.slug} article={article} onOpen={setActive} />
            ))}
          </div>
        ) : (
          <div className="text-center text-slate-600 dark:text-slate-300 mb-12">
            No hay noticias disponibles por ahora.
          </div>
        )}

        <div className="text-center">
          <Button size="lg" variant="outline" onClick={() => setShowAll(true)}>
            Ver todas las noticias
          </Button>
        </div>
      </Container>

      {/* Modal de detalle */}
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
        {active && (
          <>
            <div className="p-6 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100 text-xs font-medium rounded-full">
                  {active.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {active.title}
                </h3>
              </div>
              <div className="mt-2 flex items-center text-sm text-slate-500 dark:text-slate-400">
                <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
                <time dateTime={active.date}>{formatDateCO(active.date)}</time>
              </div>
            </div>

            <div className="px-6">
              <NewsImage src={active.image} alt={active.title} className="rounded-xl" />
            </div>

            <div className="p-6">
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">Resumen</h4>
              <p className="text-slate-600 dark:text-slate-300">{active.excerpt}</p>
            </div>

            <div className="px-6 pb-6 flex justify-end">
              <Button variant="outline" onClick={() => setActive(null)}>Cerrar</Button>
            </div>
          </>
        )}
      </Modal>

      {/* Modal "Ver todas" (sin enlaces). Clic en una tarjeta -> cierra este modal y abre el de detalle */}
      <Modal open={showAll} onClose={() => setShowAll(false)} title="Todas las noticias">
        <div className="p-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((article) => (
              <NewsCard
                key={`all-${article.slug}`}
                article={article}
                onOpen={(a) => {
                  setShowAll(false);
                  // pequeña demora para asegurar desmontaje antes de abrir el otro modal
                  setTimeout(() => setActive(a), 0);
                }}
              />
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Button variant="outline" onClick={() => setShowAll(false)}>Cerrar</Button>
          </div>
        </div>
      </Modal>

      {/* animaciones si no existen globalmente */}
      <style>{`
        @keyframes fade-in { from{opacity:0} to{opacity:1} }
        @keyframes fade-in-up { from{opacity:0; transform:translateY(6px)} to{opacity:1; transform:translateY(0)} }
        .animate-fade-in { animation: fade-in .15s ease-out both; }
        .animate-fade-in-up { animation: fade-in-up .2s ease-out both; }
      `}</style>
    </section>
  );
};
