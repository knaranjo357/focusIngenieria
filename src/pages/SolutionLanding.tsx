import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  Layers3,
  ShieldCheck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  getSolutionBySlug,
  type SolutionUnit,
} from '../data/seo-solutions';
import { useSite, type Locale } from '../lib/site-context';

const labels: Record<Locale, {
  home: string;
  solutions: string;
  portfolio: string;
  challenge: string;
  scope: string;
  deliverables: string;
  deliverablesIntro: string;
  sectors: string;
  criteria: string;
  criteriaIntro: string;
  faq: string;
  related: string;
  relatedIntro: string;
  talk: string;
  talkTitle: string;
  talkBody: string;
  viewUnit: string;
  notFoundTitle: string;
  notFoundBody: string;
  back: string;
}> = {
  es: {
    home: 'Inicio',
    solutions: 'Soluciones',
    portfolio: 'Portafolio de ingeniería',
    challenge: 'El reto operativo',
    scope: 'Alcance de la solución',
    deliverables: 'Qué queda listo para operar',
    deliverablesIntro: 'El alcance se traduce en artefactos revisables, pruebas y conocimiento transferible.',
    sectors: 'Dónde aporta valor',
    criteria: 'Criterios para tomar una buena decisión',
    criteriaIntro: 'Estas variables evitan comparar únicamente marcas, cantidades o una cifra inicial de inversión.',
    faq: 'Preguntas técnicas frecuentes',
    related: 'Soluciones que completan la arquitectura',
    relatedIntro: 'Un sistema sólido conecta especialidades sin duplicar plataformas ni responsabilidades.',
    talk: 'Plantear mi reto',
    talkTitle: 'Diseñemos una solución que su equipo pueda operar.',
    talkBody: 'Comparta el contexto, los activos y la decisión que necesita mejorar. Empezaremos por las preguntas técnicas correctas.',
    viewUnit: 'Explorar la unidad',
    notFoundTitle: 'Esta solución no está en el catálogo.',
    notFoundBody: 'La coordenada puede haber cambiado o todavía no forma parte del portafolio publicado.',
    back: 'Volver a servicios',
  },
  en: {
    home: 'Home',
    solutions: 'Solutions',
    portfolio: 'Engineering portfolio',
    challenge: 'The operational challenge',
    scope: 'Solution scope',
    deliverables: 'What is ready for operations',
    deliverablesIntro: 'Scope becomes reviewable artifacts, tests and knowledge your team can retain.',
    sectors: 'Where it creates value',
    criteria: 'Criteria for a sound decision',
    criteriaIntro: 'These variables prevent comparisons based only on brands, device counts or initial investment.',
    faq: 'Frequently asked technical questions',
    related: 'Solutions that complete the architecture',
    relatedIntro: 'A robust system connects disciplines without duplicating platforms or responsibilities.',
    talk: 'Discuss my challenge',
    talkTitle: 'Let us design a solution your team can operate.',
    talkBody: 'Share the context, assets and decision you need to improve. We will start with the right technical questions.',
    viewUnit: 'Explore the business unit',
    notFoundTitle: 'This solution is not in the catalog.',
    notFoundBody: 'The coordinate may have changed or may not yet be part of the published portfolio.',
    back: 'Back to services',
  },
};

const unitPresentation: Record<SolutionUnit, {
  name: string;
  marker: string;
  soft: string;
  border: string;
}> = {
  SAC: {
    name: 'Smart Security',
    marker: 'bg-orange-400',
    soft: 'bg-orange-400/10 text-orange-700 dark:text-orange-300',
    border: 'border-orange-400/35',
  },
  MET: {
    name: 'City Solutions',
    marker: 'bg-emerald-400',
    soft: 'bg-emerald-400/10 text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-400/35',
  },
  SIAC: {
    name: 'Smart Innovation',
    marker: 'bg-violet-400',
    soft: 'bg-violet-400/10 text-violet-700 dark:text-violet-300',
    border: 'border-violet-400/35',
  },
  UAS: {
    name: 'SkyGuard',
    marker: 'bg-sky-400',
    soft: 'bg-sky-400/10 text-sky-700 dark:text-sky-300',
    border: 'border-sky-400/35',
  },
};

export function SolutionLanding() {
  const { slug } = useParams<{ slug: string }>();
  const { locale } = useSite();
  const copy = labels[locale];
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return (
      <section className="grid min-h-[78vh] place-items-center bg-[#f7f7f5] px-5 pb-20 pt-36 text-center dark:bg-[#050505]">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-orange-600 dark:text-orange-400">Error 404</p>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-6xl dark:text-white">
            {copy.notFoundTitle}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">{copy.notFoundBody}</p>
          <Link to="/servicios" className="button-primary mt-9">
            {copy.back} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const content = solution.content[locale];
  const unit = unitPresentation[solution.unit];
  const unitHref = `/servicios/${solution.unit.toLowerCase()}`;
  const relatedSolutions = solution.relatedSlugs
    .map((relatedSlug) => getSolutionBySlug(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  return (
    <article className="min-h-screen bg-[#f7f7f5] text-slate-950 dark:bg-[#050505] dark:text-white">
      <header className="relative overflow-hidden bg-[#071210] pb-20 pt-32 text-white sm:pb-24 sm:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="pointer-events-none absolute -right-44 -top-48 h-[560px] w-[560px] rounded-full bg-orange-400/[0.12] blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="transition-colors hover:text-white">{copy.home}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/servicios" className="transition-colors hover:text-white">{copy.solutions}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-200">{solution.unit}</span>
          </nav>

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${unit.marker}`} />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
                  {solution.index} · {solution.unit} · {unit.name}
                </span>
              </div>
              <p className="mt-7 text-sm font-semibold text-orange-300">{content.eyebrow}</p>
              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3rem,6.4vw,6.8rem)] font-semibold leading-[0.93] tracking-[-0.055em]">
                {content.title}
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">{content.summary}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contacto" className="button-primary">
                  {copy.talk} <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to={unitHref} className="button-secondary">
                  {copy.viewUnit} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <aside className="border-l border-white/15 pl-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">{copy.portfolio}</p>
              <p className="mt-4 text-2xl font-semibold">{solution.unit}</p>
              <p className="mt-1 text-sm text-slate-400">{unit.name}</p>
              <div className="mt-7 h-px bg-white/10" />
              <p className="mt-6 text-sm leading-6 text-slate-400">{content.eyebrow}</p>
            </aside>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <section className="grid gap-12 border-b border-slate-200 pb-20 dark:border-white/10 lg:grid-cols-2 lg:gap-20 lg:pb-28">
          <div>
            <div className="flex items-center gap-3">
              <CircleDot className="h-5 w-5 text-orange-500" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{copy.challenge}</h2>
            </div>
            <p className="mt-7 text-xl leading-9 text-slate-700 dark:text-slate-300">{content.problem}</p>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <Layers3 className="h-5 w-5 text-orange-500" />
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{copy.scope}</h2>
            </div>
            <p className="mt-7 text-xl leading-9 text-slate-700 dark:text-slate-300">{content.scope}</p>
          </div>
        </section>

        <section className="grid gap-12 border-b border-slate-200 py-20 dark:border-white/10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">02 · {copy.deliverables}</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">{copy.deliverables}</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-slate-600 dark:text-slate-400">{copy.deliverablesIntro}</p>

            <div className={`mt-10 rounded-2xl border p-6 ${unit.border} ${unit.soft}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em]">{copy.sectors}</p>
              <ul className="mt-5 space-y-3">
                {content.sectors.map((sector) => (
                  <li key={sector} className="flex items-start gap-3 text-sm leading-6">
                    <span className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${unit.marker}`} />
                    {sector}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {content.deliverables.map((deliverable, index) => (
              <li key={deliverable} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.035] sm:p-7">
                <div className="flex items-center justify-between">
                  <ClipboardCheck className="h-5 w-5 text-orange-500" />
                  <span className="font-mono text-[10px] text-slate-400">0{index + 1}</span>
                </div>
                <p className="mt-8 text-base font-semibold leading-7 text-slate-900 dark:text-white">{deliverable}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-b border-slate-200 py-20 dark:border-white/10 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">03 · Decision framework</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">{copy.criteria}</h2>
            <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-400">{copy.criteriaIntro}</p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-slate-200 dark:bg-white/10 lg:grid-cols-3">
            {content.criteria.map((criterion, index) => (
              <div key={criterion.title} className="bg-[#f7f7f5] p-7 dark:bg-[#080808] sm:p-9">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-5 w-5 text-orange-500" />
                  <span className="font-mono text-[10px] text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-9 text-xl font-semibold">{criterion.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{criterion.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-12 border-b border-slate-200 py-20 dark:border-white/10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20 lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">04 · FAQ</p>
            <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{copy.faq}</h2>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
            {content.faqs.map((faq, index) => (
              <details key={faq.question} className="group py-2">
                <summary className="flex cursor-pointer list-none items-start gap-5 py-6 text-left text-lg font-semibold marker:hidden">
                  <span className="font-mono text-[10px] leading-7 text-orange-500">0{index + 1}</span>
                  <span className="flex-1">{faq.question}</span>
                  <span aria-hidden="true" className="mt-1 text-xl font-light text-slate-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-7 pl-10 pr-8 text-base leading-8 text-slate-600 dark:text-slate-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">05 · System thinking</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{copy.related}</h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">{copy.relatedIntro}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {relatedSolutions.map((related) => {
              const relatedContent = related.content[locale];
              const relatedUnit = unitPresentation[related.unit];
              return (
                <Link
                  key={related.slug}
                  to={`/soluciones/${related.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-orange-400/50 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-orange-400/50 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">{related.index} · {related.unit}</span>
                    <span className={`h-2.5 w-2.5 rounded-full ${relatedUnit.marker}`} />
                  </div>
                  <h3 className="mt-8 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.025em]">{relatedContent.title}</h3>
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-orange-600 dark:text-orange-400">
                    {copy.solutions} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <section className="bg-[#071210] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1344px] flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-orange-300">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Focus Ingeniería · {solution.unit}</span>
            </div>
            <h2 className="mt-7 max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">{copy.talkTitle}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{copy.talkBody}</p>
          </div>
          <Link to="/contacto" className="button-primary flex-none">
            {copy.talk} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
