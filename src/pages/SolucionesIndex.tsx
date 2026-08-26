import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Filter, MapPin, Plane, RadioTower, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { seoSolutions, type SolutionUnit } from '../data/seo-solutions';
import { SEO_KEYWORD_CLUSTERS } from '../data/seo-keywords';
import { useSite } from '../lib/site-context';

const unitIcons: Record<SolutionUnit, typeof ShieldCheck> = {
  SAC: ShieldCheck,
  MET: RadioTower,
  SIAC: Cpu,
  UAS: Plane,
};

const unitColors: Record<SolutionUnit, { badge: string; text: string }> = {
  SAC: { badge: 'bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400', text: 'text-orange-500' },
  MET: { badge: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400', text: 'text-emerald-500' },
  SIAC: { badge: 'bg-violet-500/10 text-violet-600 border-violet-500/20 dark:text-violet-400', text: 'text-violet-500' },
  UAS: { badge: 'bg-sky-500/10 text-sky-600 border-sky-500/20 dark:text-sky-400', text: 'text-sky-500' },
};

export function SolucionesIndex() {
  const { locale } = useSite();
  const isSpanish = locale === 'es';
  const [selectedUnit, setSelectedUnit] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSolutions = seoSolutions.filter((solution) => {
    const matchesUnit = selectedUnit === 'ALL' || solution.unit === selectedUnit;
    const content = solution.content[locale];
    const matchesSearch =
      !searchTerm ||
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.eyebrow.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesUnit && matchesSearch;
  });

  const filteredClusters = SEO_KEYWORD_CLUSTERS.filter((cluster) => {
    const matchesUnit = selectedUnit === 'ALL' || cluster.unit === selectedUnit || cluster.unit === 'GENERAL';
    const matchesSearch =
      !searchTerm ||
      cluster.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cluster.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesUnit && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-slate-950 dark:bg-[#050505] dark:text-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-[#071210] pb-20 pt-32 text-white sm:pb-24 sm:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-orange-400">
            {isSpanish ? 'Catálogo Técnico & Arquitectura' : 'Technical Directory & Architecture'}
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.5rem,5.5vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            {isSpanish ? 'Directorio Integral de Soluciones' : 'Integrated Solutions Directory'}
            <br />
            <span className="text-orange-400">{isSpanish ? 'Especializadas en Colombia' : 'Engineered for Colombia'}</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            {isSpanish
              ? 'Consulte las 16 soluciones de ingeniería de alta especialidad que integran seguridad electrónica, conectividad metropolitana, desarrollo digital y sistemas aéreos no tripulados.'
              : 'Explore the 16 specialized engineering solutions combining electronic security, municipal connectivity, software innovation and unmanned aerial systems.'}
          </p>

          {/* Filter Bar */}
          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 mr-2">
                <Filter className="h-3.5 w-3.5" /> {isSpanish ? 'Unidad:' : 'Unit:'}
              </span>
              {[
                { id: 'ALL', label: isSpanish ? 'Todas (16)' : 'All (16)' },
                { id: 'SAC', label: 'SAC · Smart Security' },
                { id: 'MET', label: 'MET · City Solutions' },
                { id: 'SIAC', label: 'SIAC · Smart Innovation' },
                { id: 'UAS', label: 'UAS · SkyGuard' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedUnit(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    selectedUnit === tab.id
                      ? 'bg-orange-500 text-black shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={isSpanish ? 'Buscar solución o tecnología...' : 'Search solution or keyword...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-black/40 py-2 pl-9 pr-4 text-xs text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Cards Grid */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex items-end justify-between border-b border-black/10 pb-6 dark:border-white/10">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {isSpanish ? 'Soluciones de Ingeniería Desplegadas' : 'Engineered Solutions in Operation'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isSpanish
                ? `Mostrando ${filteredSolutions.length} soluciones técnicas documentadas`
                : `Displaying ${filteredSolutions.length} documented technical solutions`}
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSolutions.map((solution) => {
            const content = solution.content[locale];
            const Icon = unitIcons[solution.unit];
            const color = unitColors[solution.unit];

            return (
              <Link
                key={solution.slug}
                to={`/soluciones/${solution.slug}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500 hover:shadow-xl dark:border-white/10 dark:bg-[#0c0c0c] dark:hover:border-orange-500 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase ${color.badge}`}>
                      <Icon className="h-3.5 w-3.5" />
                      {solution.index} · {solution.unit}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-slate-400 transition-colors group-hover:text-orange-500" />
                  </div>

                  <p className="mt-6 text-xs font-semibold tracking-wide text-orange-600 dark:text-orange-400">
                    {content.eyebrow}
                  </p>

                  <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight text-slate-900 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                    {content.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {content.summary}
                  </p>
                </div>

                <div className="mt-8 border-t border-black/5 pt-4 dark:border-white/5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span>{isSpanish ? 'Sectores clave:' : 'Key sectors:'}</span>
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      {content.sectors.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400">
                    {isSpanish ? 'Ver arquitectura y entregables' : 'View architecture & deliverables'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Semantic High-Impact Technical Clustered Index (>1000 Keywords & Search Intents) */}
      <section className="border-t border-black/10 bg-[#ededed] py-16 dark:border-white/10 dark:bg-[#090909] sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>{isSpanish ? 'Directorio Semántico & Especialidades' : 'Semantic Index & Specialties'}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {isSpanish ? 'Despliegues Técnicos y Capacidades en Colombia' : 'Technical Capabilities & Deployments'}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              {isSpanish
                ? 'Base de conocimiento estructurada que cubre cada requerimiento técnico, normativo y territorial para proyectos de infraestructura tecnológica de misión crítica.'
                : 'Structured knowledge framework detailing technical, regulatory and regional capabilities for mission-critical infrastructure projects.'}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredClusters.map((cluster) => (
              <div
                key={cluster.id}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#111]"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  {cluster.unit}
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                  {cluster.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {cluster.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cluster.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="rounded bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 dark:bg-white/5 dark:text-slate-300"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Regional coverage highlight */}
          <div className="mt-12 rounded-2xl border border-orange-500/20 bg-orange-500/5 p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-black">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
              {isSpanish ? 'Presencia y Cobertura Operacional en Colombia' : 'Operational Presence in Colombia'}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              {isSpanish
                ? 'Sede principal en Bucaramanga, Santander con capacidad técnica y cuadrillas desplegadas en Bogotá D.C., Medellín, Cali, Barranquilla, Cartagena, Cúcuta, Eje Cafetero, Tolima, Huila y los Llanos Orientales.'
                : 'Headquartered in Bucaramanga, Santander with deployed engineering teams across Bogotá D.C., Medellín, Cali, Barranquilla, Cartagena, Cúcuta, Coffee Axis, Tolima, Huila and Eastern Plains.'}
            </p>
            <div className="mt-6">
              <Link to="/contacto" className="button-primary inline-flex">
                {isSpanish ? 'Cotizar proyecto de ingeniería' : 'Request engineering proposal'} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
