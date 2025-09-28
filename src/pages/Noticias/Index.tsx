import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom';
import { Calendar, Search, ArrowRight, Clock, User, Tag as TagIcon, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

// Importa tu JSON desde la misma carpeta
import noticias from './noticias.json';

// ===== Tipos =====
type MediaItem =
  | { type: 'image'; url: string; caption?: string }
  | { type: 'external_video'; platform?: 'facebook' | 'youtube' | string; url: string; caption?: string };

type NewsArticle = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  readTime?: string;
  location?: string;
  tags?: string[];
  media?: MediaItem[];
  sources?: { label: string; url: string }[];
};

// ===== Utilidades =====
const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });

const cx = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

// ===== Modal (sin Dialog) =====
const Modal: React.FC<{ open: boolean; onClose: () => void; children: React.ReactNode; ariaLabel?: string }> = ({
  open,
  onClose,
  children,
  ariaLabel = 'Diálogo de noticia',
}) => {
  // Bloquear scroll del body
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const content = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-[100]"
      onClick={(e) => {
        // Cerrar si clickea fuera del panel
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Panel */}
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-full flex items-start justify-center p-4 sm:p-8">
          <div className="relative w-full max-w-5xl rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-black/5">
            {/* Botón cerrar */}
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
            {children}
          </div>
        </div>
      </div>
    </div>
  );

  // Portal al body para evitar z-index/contexto
  return ReactDOM.createPortal(content, document.body);
};

// ===== Carrusel de media =====
const MediaCarousel: React.FC<{ media: MediaItem[] }> = ({ media }) => {
  const [i, setI] = useState(0);
  const total = media.length;

  const go = (dir: number) => setI((prev) => (prev + dir + total) % total);

  const current = media[i];

  // Generar embed de Facebook si aplica
  const renderItem = (m: MediaItem) => {
    if (m.type === 'image') {
      return (
        <img
          src={m.url}
          alt={m.caption || 'Imagen de la noticia'}
          loading="lazy"
          className="w-full h-[340px] sm:h-[420px] object-cover rounded-xl"
        />
      );
    }
    if (m.type === 'external_video') {
      if ((m.platform || '').toLowerCase() === 'facebook') {
        const encoded = encodeURIComponent(m.url);
        const src = `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&width=800`;
        return (
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              title="Video de Facebook"
              className="w-full h-full"
              src={src}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        );
      }
      // Fallback: enlace externo
      return (
        <div className="w-full aspect-video flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
          <a
            href={m.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-medium underline"
          >
            Ver video <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative">
      {renderItem(current)}

      {total > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 dark:bg-slate-800/90 shadow p-2 hover:bg-white dark:hover:bg-slate-800"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 dark:bg-slate-800/90 shadow p-2 hover:bg-white dark:hover:bg-slate-800"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {media.map((_, idx) => (
              <span
                key={idx}
                onClick={() => setI(idx)}
                className={cx(
                  'h-2 w-2 rounded-full cursor-pointer',
                  idx === i ? 'bg-white dark:bg-slate-200' : 'bg-white/60 dark:bg-slate-500/60'
                )}
              />
            ))}
          </div>
        </>
      )}

      {current.caption && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{current.caption}</p>}
    </div>
  );
};

// ===== Página =====
export const NoticiasIndex: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const data = noticias as NewsArticle[];

  const categories = useMemo(() => {
    const set = new Set<string>(['Todas']);
    data.forEach((n) => n.category && set.add(n.category));
    return Array.from(set);
  }, [data]);

  const filteredNews = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return data.filter((article) => {
      const matchesCategory = selectedCategory === 'Todas' || article.category === selectedCategory;
      const haystack = `${article.title} ${article.excerpt} ${article.content}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [data, searchTerm, selectedCategory]);

  const openArticle = (article: NewsArticle) => {
    setActiveArticle(article);
    setOpen(true);
  };

  const closeArticle = () => {
    setOpen(false);
    // pequeña demora para limpiar estado tras la animación (si agregas animaciones)
    setTimeout(() => setActiveArticle(null), 150);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>Noticias y actualizaciones | Focus Ingeniería</title>
      <meta
        name="description"
        content="Mantente al día con las últimas noticias, proyectos e innovaciones de Focus Ingeniería en seguridad, conectividad y ciudades inteligentes."
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
        posterSrc="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Innovación que transforma territorios"
        subtitle="Mantente al día con nuestros proyectos, logros e innovaciones más recientes"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
            <a href="#noticias" className="flex items-center">
              Ver noticias
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver proyectos</a>
          </Button>
        </div>
      </VideoHero>

      {/* Filtros */}
      <section id="noticias" className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Container>
          {/* Buscador */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar noticias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>

          {/* Categorías */}
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cx(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  selectedCategory === category
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Conteo */}
          <p className="text-slate-600 dark:text-slate-400">
            {filteredNews.length} artículo{filteredNews.length !== 1 ? 's' : ''} encontrado
            {filteredNews.length !== 1 ? 's' : ''}
          </p>
        </Container>
      </section>

      {/* Destacado */}
      {filteredNews.length > 0 && (
        <section className="py-12 bg-slate-50 dark:bg-slate-800">
          <Container>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Artículo Destacado</h2>
            </div>

            <Card
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() => openArticle(filteredNews[0])}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <img
                    src={filteredNews[0].image || filteredNews[0].media?.find((m) => m.type === 'image')?.url || ''}
                    alt={filteredNews[0].title}
                    className="h-64 lg:h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-slate-900">
                      {filteredNews[0].category}
                    </Badge>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center text-sm text-slate-500 dark:text-slate-400 mb-4">
                    <Calendar className="h-4 w-4 mr-2" />
                    {formatDate(filteredNews[0].date)}
                    {filteredNews[0].readTime && (
                      <>
                        <Clock className="h-4 w-4 ml-4 mr-2" />
                        {filteredNews[0].readTime}
                      </>
                    )}
                    <User className="h-4 w-4 ml-4 mr-2" />
                    {filteredNews[0].author}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {filteredNews[0].title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{filteredNews[0].excerpt}</p>

                  <Button className="self-start group/btn">
                    <span className="flex items-center">
                      Leer artículo completo
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </div>
              </div>
            </Card>
          </Container>
        </section>
      )}

      {/* Grid de noticias */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          {filteredNews.length > 1 && (
            <>
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Más Noticias</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.slice(1).map((article) => (
                  <Card
                    key={article.id}
                    className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300"
                    onClick={() => openArticle(article)}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={article.image || article.media?.find((m) => m.type === 'image')?.url || ''}
                        alt={article.title}
                        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-white/90 text-slate-900">
                          {article.category}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="pb-2">
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-2">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(article.date)}
                        {article.readTime && (
                          <>
                            <Clock className="h-4 w-4 ml-3 mr-1" />
                            {article.readTime}
                          </>
                        )}
                      </div>
                      <CardTitle className="text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <CardDescription className="text-base mb-4 line-clamp-3">{article.excerpt}</CardDescription>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <User className="h-4 w-4 mr-1" />
                          {article.author}
                        </div>

                        <Button
                          variant="ghost"
                          className="group/btn p-0 h-auto font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300"
                        >
                          <span className="flex items-center">
                            Leer más
                            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                          </span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {filteredNews.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">No se encontraron noticias</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Intenta ajustar los filtros o términos de búsqueda</p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Todas');
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-green-600 dark:from-cyan-700 dark:to-green-700">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Mantente Informado</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Suscríbete a nuestro boletín y recibe las últimas noticias sobre innovación tecnológica
            </p>

            <div className="max-w-md mx-auto">
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Tu email"
                  className="flex-1 px-4 py-3 rounded-xl text-slate-900 focus:ring-2 focus:ring-white focus:outline-none"
                />
                <Button className="bg-white text-cyan-600 hover:bg-slate-100 px-6">Suscribirse</Button>
              </div>
              <p className="text-sm opacity-75 mt-3">No spam. Solo noticias relevantes sobre tecnología e innovación.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ===== Modal de Noticia ===== */}
      <Modal open={open && !!activeArticle} onClose={closeArticle} ariaLabel={activeArticle?.title}>
        {activeArticle && (
          <div className="p-5 sm:p-8">
            {/* Encabezado */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge className="bg-cyan-600 text-white">{activeArticle.category}</Badge>
              {activeArticle.location && (
                <span className="text-sm text-slate-500 dark:text-slate-400">{activeArticle.location}</span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{activeArticle.title}</h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {formatDate(activeArticle.date)}
              </span>
              <span className="inline-flex items-center">
                <User className="h-4 w-4 mr-2" />
                {activeArticle.author}
              </span>
              {activeArticle.readTime && (
                <span className="inline-flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {activeArticle.readTime}
                </span>
              )}
            </div>

            {/* Media */}
            {activeArticle.media && activeArticle.media.length > 0 && (
              <div className="mt-6">
                <MediaCarousel media={activeArticle.media} />
              </div>
            )}

            {/* Resumen + Contenido */}
            <div className="mt-6 space-y-4">
              <p className="text-lg text-slate-700 dark:text-slate-200">{activeArticle.excerpt}</p>
              <div className="prose prose-slate max-w-none dark:prose-invert whitespace-pre-wrap">
                {activeArticle.content}
              </div>
            </div>

            {/* Tags */}
            {activeArticle.tags && activeArticle.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center text-sm text-slate-500 dark:text-slate-400 mr-1">
                  <TagIcon className="h-4 w-4 mr-1" /> Etiquetas:
                </span>
                {activeArticle.tags.map((t) => (
                  <Badge key={t} variant="outline" className="border-slate-300 dark:border-slate-700">
                    {t}
                  </Badge>
                ))}
              </div>
            )}

            {/* Fuentes */}
            {activeArticle.sources && activeArticle.sources.length > 0 && (
              <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Fuentes</h4>
                <ul className="space-y-1">
                  {activeArticle.sources.map((s, idx) => (
                    <li key={idx}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-300 hover:underline"
                      >
                        {s.label} <ExternalLink className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Acciones */}
            <div className="mt-8 flex justify-end gap-3">
              <Button variant="outline" onClick={closeArticle}>
                Cerrar
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default NoticiasIndex;
