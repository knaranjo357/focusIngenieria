import { BarChart3, Calendar, CheckCircle, Cloud, Code, Phone, Shield } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Button } from '../../components/ui/button';
import { Container } from '../../components/layout/Container';
import { useSite } from '../../lib/site-context';

const content = {
  es: {
    heroTitle: 'Transformación digital, segura y ágil',
    heroSubtitle: 'Software inteligente, nube escalable y ciberseguridad avanzada para operaciones que deben evolucionar sin detenerse.',
    heroPrimary: 'Agendar demostración',
    heroSecondary: 'Ver casos SIAC',
    servicesKicker: 'SIAC / Smart Innovation',
    servicesTitle: 'Capacidad digital diseñada alrededor de la operación.',
    servicesIntro: 'Integramos producto, infraestructura y seguridad para convertir datos y procesos en decisiones más rápidas y confiables.',
    solutions: [
      { icon: Code, title: 'Desarrollo de software', description: 'Aplicaciones web, móviles y tableros a medida para operaciones específicas.', features: ['React / Angular', 'Aplicaciones móviles', 'APIs REST', 'Tableros BI'] },
      { icon: Cloud, title: 'Soluciones en la nube', description: 'Arquitectura, DevOps y observabilidad para infraestructuras escalables.', features: ['AWS / Azure', 'DevOps / CI-CD', 'Microservicios', 'Monitoreo 24/7'] },
      { icon: Shield, title: 'Ciberseguridad', description: 'Protección de endpoints, hardening y SOC para entornos críticos.', features: ['SOC 24/7', 'Pentesting', 'Hardening', 'Cumplimiento'] },
      { icon: BarChart3, title: 'Analítica e IA', description: 'Videoanalítica, pronóstico y detección de anomalías con aprendizaje automático.', features: ['Visión artificial', 'ML / IA', 'Pronóstico', 'Detección de anomalías'] },
    ],
    architectureKicker: 'Arquitectura de referencia',
    architectureTitle: 'Del dato capturado a una acción útil.',
    architectureIntro: 'Un flujo trazable y seguro para procesar información en tiempo real y convertirla en alertas, automatizaciones y contexto operativo.',
    architecture: [
      { step: 'Fuentes de datos', description: 'Sensores, cámaras, APIs y bases de datos.' },
      { step: 'ETL y streaming', description: 'Procesamiento en tiempo real y por lotes.' },
      { step: 'Modelos', description: 'Aprendizaje automático y algoritmos predictivos.' },
      { step: 'Visualización', description: 'Tableros y alertas automáticas.' },
    ],
    resultsTitle: 'Resultados SIAC',
    resultsIntro: 'Indicadores de referencia para soluciones diseñadas con foco en disponibilidad, velocidad y seguridad.',
    results: [
      { metric: '80%+', description: 'menos tiempo de procesamiento' },
      { metric: '99,9%', description: 'disponibilidad de aplicaciones' },
      { metric: '24/7', description: 'monitoreo de ciberseguridad' },
      { metric: '< 1 s', description: 'respuesta de APIs' },
    ],
    casesKicker: 'Evidencia en operación',
    casesTitle: 'Casos SIAC destacados.',
    casesIntro: 'Integraciones digitales concebidas para responder a situaciones reales, no solo para funcionar en una demostración.',
    cases: [
      { title: 'Plataforma de videoanalítica', location: 'Bucaramanga, Santander', description: 'IA para detección automática de incidentes en tiempo real.', results: ['95% de precisión en detección', '< 30 s para generar alertas', '200+ cámaras integradas'], image: '/media/project-cameras.webp', alt: 'Centro de monitoreo con videoanalítica integrada por Focus Ingeniería' },
      { title: 'Tablero operativo unificado', location: 'Piedecuesta, Santander', description: 'Centro de control con integración multisistema e inteligencia de negocio.', results: ['5 sistemas integrados', '50+ KPI en tiempo real', '99,9% de disponibilidad'], image: '/media/hero-projects.webp', alt: 'Infraestructura y centros de control integrados por Focus Ingeniería' },
    ],
    allCases: 'Ver todos los casos SIAC',
    ctaTitle: '¿Listo para convertir datos en capacidad operativa?',
    ctaText: 'Agenda una demostración enfocada en tu contexto y descubre cómo SIAC puede digitalizar, proteger y optimizar tus procesos.',
    ctaPrimary: 'Agendar demostración gratuita',
    call: 'Llamar ahora',
  },
  en: {
    heroTitle: 'Secure, agile digital transformation',
    heroSubtitle: 'Intelligent software, scalable cloud and advanced cybersecurity for operations that must evolve without stopping.',
    heroPrimary: 'Schedule a demo',
    heroSecondary: 'View SIAC cases',
    servicesKicker: 'SIAC / Smart Innovation',
    servicesTitle: 'Digital capability designed around the operation.',
    servicesIntro: 'We integrate product, infrastructure and security to turn data and processes into faster, more reliable decisions.',
    solutions: [
      { icon: Code, title: 'Software development', description: 'Custom web and mobile applications and dashboards for specific operations.', features: ['React / Angular', 'Mobile applications', 'REST APIs', 'BI dashboards'] },
      { icon: Cloud, title: 'Cloud solutions', description: 'Architecture, DevOps and observability for scalable infrastructure.', features: ['AWS / Azure', 'DevOps / CI-CD', 'Microservices', '24/7 monitoring'] },
      { icon: Shield, title: 'Cybersecurity', description: 'Endpoint protection, hardening and SOC services for critical environments.', features: ['24/7 SOC', 'Penetration testing', 'Hardening', 'Compliance'] },
      { icon: BarChart3, title: 'Analytics and AI', description: 'Video analytics, forecasting and anomaly detection with machine learning.', features: ['Computer vision', 'ML / AI', 'Forecasting', 'Anomaly detection'] },
    ],
    architectureKicker: 'Reference architecture',
    architectureTitle: 'From captured data to useful action.',
    architectureIntro: 'A traceable, secure flow that processes information in real time and turns it into alerts, automation and operational context.',
    architecture: [
      { step: 'Data sources', description: 'Sensors, cameras, APIs and databases.' },
      { step: 'ETL and streaming', description: 'Real-time and batch processing.' },
      { step: 'Models', description: 'Machine learning and predictive algorithms.' },
      { step: 'Visualization', description: 'Dashboards and automated alerts.' },
    ],
    resultsTitle: 'SIAC results',
    resultsIntro: 'Reference indicators for solutions designed around availability, speed and security.',
    results: [
      { metric: '80%+', description: 'less processing time' },
      { metric: '99.9%', description: 'application availability' },
      { metric: '24/7', description: 'cybersecurity monitoring' },
      { metric: '< 1 s', description: 'API response time' },
    ],
    casesKicker: 'Evidence in operation',
    casesTitle: 'Featured SIAC cases.',
    casesIntro: 'Digital integrations conceived to respond to real situations, not merely to work in a demo.',
    cases: [
      { title: 'Video analytics platform', location: 'Bucaramanga, Santander', description: 'AI for automatic, real-time incident detection.', results: ['95% detection accuracy', '< 30 s to generate alerts', '200+ integrated cameras'], image: '/media/project-cameras.webp', alt: 'Monitoring center with video analytics integrated by Focus Ingeniería' },
      { title: 'Unified operations dashboard', location: 'Piedecuesta, Santander', description: 'Control center with multisystem integration and business intelligence.', results: ['5 integrated systems', '50+ real-time KPIs', '99.9% availability'], image: '/media/hero-projects.webp', alt: 'Infrastructure and control centers integrated by Focus Ingeniería' },
    ],
    allCases: 'View all SIAC cases',
    ctaTitle: 'Ready to turn data into operational capability?',
    ctaText: 'Schedule a demo focused on your context and discover how SIAC can digitize, protect and optimize your processes.',
    ctaPrimary: 'Schedule a free demo',
    call: 'Call now',
  },
} as const;

export const SIAC = () => {
  const { locale } = useSite();
  const t = content[locale];
  const route = (path: string) => locale === 'en' ? '/en' + path : path;

  return (
    <div className="min-h-screen bg-[#f6f6f2] pt-16 text-slate-950 dark:bg-[#080a09] dark:text-white">
      <VideoHero videoSrc="" posterSrc="/media/project-cameras.webp" title={t.heroTitle} subtitle={t.heroSubtitle}>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400">
            <a href={route('/contacto')} className="flex items-center" aria-label={t.heroPrimary}>
              {t.heroPrimary}<Calendar className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-[#080a09]">
            <a href={route('/proyectos')} aria-label={t.heroSecondary}>{t.heroSecondary}</a>
          </Button>
        </div>
      </VideoHero>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-8 border-b border-slate-300 pb-10 dark:border-white/15 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.servicesKicker}</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.04em] sm:text-5xl lg:text-6xl">{t.servicesTitle}</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.servicesIntro}</p>
          </div>

          <div className="mt-12 grid border-l border-t border-slate-300 dark:border-white/15 lg:grid-cols-2">
            {t.solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <article key={solution.title} className="group min-h-[360px] border-b border-r border-slate-300 bg-white p-7 transition-colors hover:bg-orange-50 dark:border-white/15 dark:bg-[#0d100f] dark:hover:bg-[#15110d] sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[.2em] text-slate-500">0{index + 1}</span>
                    <span className="grid h-12 w-12 place-items-center border border-orange-500 bg-orange-500 text-[#080a09]"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  </div>
                  <h3 className="mt-16 text-2xl font-semibold tracking-tight sm:text-3xl">{solution.title}</h3>
                  <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">{solution.description}</p>
                  <ul className="mt-8 grid gap-2 border-t border-slate-200 pt-5 text-sm dark:border-white/10 sm:grid-cols-2">
                    {solution.features.map((feature) => <li key={feature} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-orange-500" />{feature}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-400">{t.architectureKicker}</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-.035em] sm:text-5xl">{t.architectureTitle}</h2>
              <p className="mt-6 max-w-xl leading-7 text-slate-400">{t.architectureIntro}</p>
            </div>
            <ol className="border-t border-white/15">
              {t.architecture.map((step, index) => (
                <li key={step.step} className="grid grid-cols-[48px_1fr] gap-4 border-b border-white/15 py-6">
                  <span className="font-mono text-xs text-orange-400">0{index + 1}</span>
                  <div><h3 className="text-lg font-semibold">{step.step}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-orange-500 py-16 text-[#080a09] lg:py-20">
        <Container>
          <div className="grid gap-6 border-b border-black/25 pb-8 lg:grid-cols-2 lg:items-end">
            <h2 className="text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.resultsTitle}</h2>
            <p className="max-w-2xl leading-7 lg:justify-self-end">{t.resultsIntro}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {t.results.map((result) => (
              <div key={result.metric} className="border-b border-r border-black/20 py-8 pr-4 lg:py-10">
                <strong className="block text-4xl font-semibold tracking-[-.05em] sm:text-5xl">{result.metric}</strong>
                <span className="mt-3 block max-w-[180px] text-sm font-medium uppercase tracking-[.08em]">{result.description}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.casesKicker}</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.casesTitle}</h2>
            </div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.casesIntro}</p>
          </div>
          <div className="mt-12 grid gap-px bg-slate-300 dark:bg-white/15 lg:grid-cols-2">
            {t.cases.map((case_) => (
              <article key={case_.title} className="group bg-white dark:bg-[#0d100f]">
                <div className="relative h-72 overflow-hidden bg-black sm:h-80">
                  <img src={case_.image} alt={case_.alt} className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0" />
                  <span className="absolute left-5 top-5 bg-orange-500 px-3 py-1 font-mono text-[10px] tracking-[.2em] text-black">SIAC</span>
                </div>
                <div className="p-7 sm:p-9">
                  <p className="font-mono text-xs uppercase tracking-[.12em] text-orange-600 dark:text-orange-400">{case_.location}</p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{case_.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{case_.description}</p>
                  <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5 dark:border-white/10">
                    {case_.results.map((result) => <li key={result} className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-orange-500" aria-hidden="true" />{result}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Button size="lg" variant="outline" className="rounded-sm border-slate-950 dark:border-white"><a href={route('/proyectos') + '?filter=siac'}>{t.allCases}</a></Button>
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-24">
        <Container>
          <div className="grid gap-8 border-l-4 border-orange-500 pl-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:pl-10">
            <div><h2 className="max-w-3xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.ctaTitle}</h2><p className="mt-5 max-w-2xl leading-7 text-slate-300">{t.ctaText}</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400"><a href={route('/contacto')} className="flex items-center">{t.ctaPrimary}<Calendar className="ml-2 h-5 w-5" aria-hidden="true" /></a></Button>
              <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black"><a href="tel:+573209802552" className="flex items-center"><Phone className="mr-2 h-5 w-5" aria-hidden="true" />{t.call}</a></Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
