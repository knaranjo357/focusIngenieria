import React, { useMemo, useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import {
  Search, Filter, MapPin, TrendingUp, ArrowRight, Calendar, Users, Award,
  X, ChevronLeft, ChevronRight, Tag as TagIcon, ExternalLink
} from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

// Importa el JSON (misma carpeta)
import proyectos from './proyectos.json';

// ===== Tipos =====
type MediaItem =
  | { type: 'image'; url: string; caption?: string }
  | { type: 'external_video'; platform?: 'facebook' | 'youtube' | string; url: string; caption?: string };

type Project = {
  id: number;
  slug: string;
  title: string;
  location: string;
  unidad: 'SAC' | 'MET' | 'SIAC' | 'UAS' | string;
  industria: string;
  año: string;
  description: string;
  kpis: string[];
  image?: string;
  media?: MediaItem[];
  tags?: string[];
  tecnologias?: string[];
  sources?: { label: string; url: string }[];
};

// ===== Utils =====
const formatCity = (location: string) => (location || '').split(',')[0].trim();
const cx = (...c: (string | boolean | undefined)[]) => c.filter(Boolean).join(' ');

// ===== Modal propio (sin Dialog) =====
const Modal: React.FC<{ open: boolean; onClose: () => void; children: React.ReactNode; ariaLabel?: string }> = ({
  open, onClose, children, ariaLabel = 'Detalle del proyecto'
}) => {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const content = (
    <div
      className="fixed inset-0 z-[100]"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-full flex items-start justify-center p-4 sm:p-8">
          <div className="relative w-full max-w-5xl rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-black/5">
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

  return ReactDOM.createPortal(content, document.body);
};

// ===== Carrusel de media =====
const MediaCarousel: React.FC<{ media: MediaItem[] }> = ({ media }) => {
  const [i, setI] = useState(0);
  const total = media.length;
  const go = (dir: number) => setI((prev) => (prev + dir + total) % total);
  const current = media[i];

  const render = (m: MediaItem) => {
    if (m.type === 'image') {
      return (
        <img
          src={m.url}
          alt={m.caption || 'Imagen del proyecto'}
          className="w-full h-[340px] sm:h-[420px] object-cover rounded-xl"
          loading="lazy"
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
      if ((m.platform || '').toLowerCase() === 'youtube') {
        // si te pasan la URL normal de YouTube, el iframe igual puede reproducirla
        return (
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              title="Video de YouTube"
              className="w-full h-full"
              src={m.url}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        );
      }
      return (
        <div className="w-full aspect-video flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
          <a href={m.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-medium underline">
            Ver video <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative">
      {render(current)}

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
export const ProyectosIndex: React.FC = () => {
  const data = proyectos as Project[];

  // ==== Filtros (dinámicos a partir del JSON) ====
  const unidades = useMemo(() => ['Todos', ...Array.from(new Set(data.map(p => p.unidad)))], [data]);
  const industrias = useMemo(() => ['Todas', ...Array.from(new Set(data.map(p => p.industria)))], [data]);
  const ciudades = useMemo(() => ['Todas', ...Array.from(new Set(data.map(p => formatCity(p.location))))], [data]);
  const anios = useMemo(() => ['Todos', ...Array.from(new Set(data.map(p => p.año)))].sort(), [data]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    unidad: 'Todos',
    industria: 'Todas',
    ciudad: 'Todas',
    año: 'Todos'
  });

  // Modal
  const [open, setOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const t = searchTerm.trim().toLowerCase();
    return data.filter(project => {
      const matchesSearch =
        !t ||
        `${project.title} ${project.description} ${(project.tags || []).join(' ')} ${(project.tecnologias || []).join(' ')}`.toLowerCase().includes(t);

      const matchesUnidad = selectedFilters.unidad === 'Todos' || project.unidad === selectedFilters.unidad;
      const matchesIndustria = selectedFilters.industria === 'Todas' || project.industria === selectedFilters.industria;
      const matchesCiudad = selectedFilters.ciudad === 'Todas' || formatCity(project.location) === selectedFilters.ciudad;
      const matchesAño = selectedFilters.año === 'Todos' || project.año === selectedFilters.año;

      return matchesSearch && matchesUnidad && matchesIndustria && matchesCiudad && matchesAño;
    });
  }, [data, searchTerm, selectedFilters]);

  const openProject = (p: Project) => {
    setActiveProject(p);
    setOpen(true);
  };

  const closeProject = () => {
    setOpen(false);
    setTimeout(() => setActiveProject(null), 150);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>Casos de éxito en ciudades inteligentes | Focus Ingeniería</title>
      <meta
        name="description"
        content="Más de 210 proyectos exitosos en seguridad, conectividad y smart cities. Descubre cómo hemos transformado territorios con tecnología de vanguardia."
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4"
        posterSrc="https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Más que instalaciones, operaciones exitosas"
        subtitle="210+ proyectos que han transformado la seguridad y conectividad de ciudades y organizaciones"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
            <a href="#proyectos" className="flex items-center">
              Explorar proyectos
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/contacto">Solicitar consultoría</a>
          </Button>
        </div>
      </VideoHero>

      {/* Filters Section */}
      <section id="proyectos" className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Container>
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar proyectos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>

          {/* Filter Selects (dinámicos) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Unidad</label>
              <select
                value={selectedFilters.unidad}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, unidad: e.target.value }))}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {unidades.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Industria</label>
              <select
                value={selectedFilters.industria}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, industria: e.target.value }))}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {industrias.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Ciudad</label>
              <select
                value={selectedFilters.ciudad}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, ciudad: e.target.value }))}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {ciudades.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Año</label>
              <select
                value={selectedFilters.año}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, año: e.target.value }))}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {anios.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-slate-600 dark:text-slate-400">
              {filteredProjects.length} proyecto{filteredProjects.length !== 1 ? 's' : ''} encontrado{filteredProjects.length !== 1 ? 's' : ''}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setSelectedFilters({ unidad: 'Todos', industria: 'Todas', ciudad: 'Todas', año: 'Todos' });
              }}
            >
              <Filter className="mr-2 h-4 w-4" />
              Limpiar filtros
            </Button>
          </div>
        </Container>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-300"
                onClick={() => openProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || project.media?.find(m => m.type === 'image')?.url || ''}
                    alt={project.title}
                    className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-slate-900">{project.unidad}</Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="default" className="bg-slate-900/80 text-white">{project.año}</Badge>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {project.location}
                  </div>
                  <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base line-clamp-3">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-2 mb-4">
                    {project.kpis.map((kpi, index) => (
                      <div key={index} className="flex items-center text-sm text-green-700 dark:text-green-400">
                        <TrendingUp className="h-3 w-3 mr-2" />
                        {kpi}
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="group/btn p-0 h-auto font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300">
                    <span className="flex items-center">
                      Ver caso completo
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">No se encontraron proyectos</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Intenta ajustar los filtros o términos de búsqueda</p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedFilters({ unidad: 'Todos', industria: 'Todas', ciudad: 'Todas', año: 'Todos' });
              }}>
                Limpiar filtros
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-green-600 dark:from-cyan-700 dark:to-green-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Impacto Medible</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">Resultados que transforman territorios y organizaciones</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-4"><Award className="h-12 w-12" /></div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">210+</div>
              <p className="text-white/90">Proyectos exitosos</p>
            </div>
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-4"><MapPin className="h-12 w-12" /></div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">25</div>
              <p className="text-white/90">Ciudades impactadas</p>
            </div>
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-4"><Users className="h-12 w-12" /></div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">1M+</div>
              <p className="text-white/90">Ciudadanos beneficiados</p>
            </div>
            <div className="text-center text-white">
              <div className="flex items-center justify-center mb-4"><Calendar className="h-12 w-12" /></div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">20+</div>
              <p className="text-white/90">Años de experiencia</p>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              ¿Tu proyecto será el siguiente caso de éxito?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Cuéntanos tu reto y diseñemos juntos la solución que transforme tu territorio u organización.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">
                <a href="/contacto" className="flex items-center">
                  Iniciar mi proyecto
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline">
                <a href="/servicios">Explorar servicios</a>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ===== Modal de Proyecto ===== */}
      <Modal open={open && !!activeProject} onClose={closeProject} ariaLabel={activeProject?.title}>
        {activeProject && (
          <div className="p-5 sm:p-8">
            {/* Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge className="bg-cyan-600 text-white">{activeProject.unidad}</Badge>
              <Badge variant="outline">{activeProject.industria}</Badge>
              <Badge variant="outline">{formatCity(activeProject.location)}</Badge>
              <Badge variant="default" className="bg-slate-900/80 text-white">{activeProject.año}</Badge>
            </div>

            {/* Título */}
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{activeProject.title}</h3>

            {/* Subinfo */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-2" />{activeProject.location}</span>
            </div>

            {/* Media */}
            {(activeProject.media && activeProject.media.length > 0) && (
              <div className="mt-6">
                <MediaCarousel media={activeProject.media} />
              </div>
            )}

            {/* Descripción */}
            <div className="mt-6 space-y-4">
              <p className="text-lg text-slate-700 dark:text-slate-200">{activeProject.description}</p>
            </div>

            {/* KPIs */}
            {activeProject.kpis?.length ? (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProject.kpis.map((kpi, idx) => (
                  <div key={idx} className="flex items-center text-sm text-green-700 dark:text-green-400">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    {kpi}
                  </div>
                ))}
              </div>
            ) : null}

            {/* Tecnologías */}
            {activeProject.tecnologias?.length ? (
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Tecnologías</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tecnologias.map((t) => (
                    <Badge key={t} variant="outline" className="border-slate-300 dark:border-slate-700">{t}</Badge>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Tags */}
            {activeProject.tags?.length ? (
              <div className="mt-6">
                <span className="inline-flex items-center text-sm text-slate-500 dark:text-slate-400 mr-2">
                  <TagIcon className="h-4 w-4 mr-1" /> Etiquetas:
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.tags.map((tg) => (
                    <Badge key={tg} variant="secondary">{tg}</Badge>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Fuentes */}
            {activeProject.sources?.length ? (
              <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-4">
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Fuentes</h4>
                <ul className="space-y-1">
                  {activeProject.sources.map((s, idx) => (
                    <li key={idx}>
                      <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cyan-700 dark:text-cyan-300 hover:underline">
                        {s.label} <ExternalLink className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Acción */}
            <div className="mt-8 flex justify-end">
              <Button variant="outline" onClick={closeProject}>Cerrar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProyectosIndex;
