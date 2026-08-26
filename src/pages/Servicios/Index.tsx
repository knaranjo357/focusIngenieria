import { ArrowRight, ArrowUpRight, Building2, Check, Cpu, Factory, GraduationCap, HeartPulse, Plane, RadioTower, ShieldCheck, TrafficCone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../../lib/site-context';

const services = [
  {
    number: '01',
    code: 'SAC',
    name: 'Smart Security',
    promise: 'Entornos protegidos. Operaciones bajo control.',
    promiseEn: 'Protected environments. Operations under control.',
    description: 'Integramos seguridad electrónica y automatización en una arquitectura centralizada, escalable y lista para responder.',
    descriptionEn: 'We integrate electronic security and automation into a centralized, scalable architecture built to respond.',
    icon: ShieldCheck,
    href: '/servicios/sac',
    capabilities: ['Videovigilancia ciudadana', 'Control de accesos', 'Detección de incendios', 'Centros de comando y líneas 123'],
    capabilitiesEn: ['City surveillance', 'Access control', 'Fire detection', 'Command centers and 123 emergency lines'],
  },
  {
    number: '02',
    code: 'MET',
    name: 'City Solutions',
    promise: 'Infraestructura que mueve y conecta territorios.',
    promiseEn: 'Infrastructure that moves and connects territories.',
    description: 'Diseñamos redes, energía y soluciones de movilidad para mejorar servicios urbanos y habilitar decisiones en tiempo real.',
    descriptionEn: 'We design networks, energy and mobility systems that improve urban services and enable real-time decisions.',
    icon: RadioTower,
    href: '/servicios/met',
    capabilities: ['Fibra óptica y cableado', 'Zonas WiFi', 'Tráfico y alumbrado inteligente', 'Data center y energías renovables'],
    capabilitiesEn: ['Fiber optics and structured cabling', 'Public WiFi zones', 'Smart traffic and lighting', 'Data centers and renewable energy'],
  },
  {
    number: '03',
    code: 'SIAC',
    name: 'Smart Innovation',
    promise: 'Capacidad digital diseñada alrededor del negocio.',
    promiseEn: 'Digital capability designed around the business.',
    description: 'Construimos software, datos y nube con seguridad desde el diseño para transformar procesos y acelerar decisiones.',
    descriptionEn: 'We build secure-by-design software, data and cloud systems to transform processes and accelerate decisions.',
    icon: Cpu,
    href: '/servicios/siac',
    capabilities: ['Software a medida', 'Soluciones cloud', 'Ciberseguridad', 'Analítica e inteligencia artificial'],
    capabilitiesEn: ['Custom software', 'Cloud solutions', 'Cybersecurity', 'Analytics and artificial intelligence'],
  },
  {
    number: '04',
    code: 'UAS',
    name: 'SkyGuard',
    promise: 'Visibilidad y protección desde el aire.',
    promiseEn: 'Visibility and protection from the air.',
    description: 'Desplegamos sistemas no tripulados para inspección, monitoreo y control del espacio aéreo en operaciones críticas.',
    descriptionEn: 'We deploy unmanned systems for inspection, monitoring and airspace control across critical operations.',
    icon: Plane,
    href: '/servicios/uas',
    capabilities: ['Inspección de infraestructura', 'Monitoreo ambiental', 'Seguridad perimetral móvil', 'Detección y mitigación antidrones'],
    capabilitiesEn: ['Infrastructure inspection', 'Environmental monitoring', 'Mobile perimeter security', 'Counter-drone detection and mitigation'],
  },
];

const industries = [
  { id: 'government', icon: Building2, label: 'Gobierno y territorios', labelEn: 'Government and territories' },
  { id: 'mobility', icon: TrafficCone, label: 'Movilidad y transporte', labelEn: 'Mobility and transportation' },
  { id: 'industry', icon: Factory, label: 'Industria e infraestructura', labelEn: 'Industry and infrastructure' },
  { id: 'healthcare', icon: HeartPulse, label: 'Salud', labelEn: 'Healthcare' },
  { id: 'education', icon: GraduationCap, label: 'Educación', labelEn: 'Education' },
  { id: 'public-safety', icon: ShieldCheck, label: 'Seguridad pública', labelEn: 'Public safety' },
];

export const ServicesIndex = () => {
  const { locale } = useSite();
  const isSpanish = locale === 'es';

  return (
    <div className="bg-[#f4f4f1] dark:bg-[#050505]">
    <section className="relative overflow-hidden border-b border-white/10 bg-[#070707] px-5 pb-24 pt-36 text-white sm:px-8 lg:px-12 lg:pb-32 lg:pt-44">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <p className="eyebrow">{isSpanish ? 'Portafolio de integración' : 'Integration portfolio'}</p>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(3.4rem,7vw,7.6rem)] font-semibold leading-[.9] tracking-[-.06em]">
              {isSpanish ? 'Cuatro unidades.' : 'Four business units.'}<br />
              <span className="text-orange-400">{isSpanish ? 'Una sola visión.' : 'One shared vision.'}</span>
            </h1>
          </div>
          <div className="lg:pb-3">
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              {isSpanish
                ? 'Combinamos experiencia en campo, tecnologías especializadas y acompañamiento de ciclo completo para resolver retos que cruzan lo físico y lo digital.'
                : 'We combine field experience, specialized technologies and full-lifecycle support to solve challenges spanning the physical and digital worlds.'}
            </p>
            <Link
              to="/contacto"
              className="button-primary mt-8 rounded-sm"
              aria-label={isSpanish ? 'Diseñar una solución con Focus Ingeniería' : 'Design a solution with Focus Ingeniería'}
            >
              {isSpanish ? 'Diseñar una solución' : 'Design a solution'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <nav
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 lg:grid-cols-4"
          aria-label={isSpanish ? 'Navegación por unidades de negocio' : 'Business unit navigation'}
        >
          {services.map((service) => (
            <a key={service.code} href={`#${service.code.toLowerCase()}`} className="group bg-[#0d0d0d] p-5 transition-colors hover:bg-orange-500 hover:text-black">
              <span className="font-mono text-[10px] tracking-widest text-orange-400 group-hover:text-black">{service.number}</span>
              <p className="mt-3 text-sm font-semibold">{service.code} · {service.name}</p>
            </a>
          ))}
        </nav>
      </div>
    </section>

    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="space-y-5">
          {services.map((service) => {
            const Icon = service.icon;
            const capabilities = isSpanish ? service.capabilities : service.capabilitiesEn;
            return (
              <article id={service.code.toLowerCase()} key={service.code} className="scroll-mt-28 overflow-hidden rounded-sm border border-black/10 bg-white dark:border-white/10 dark:bg-[#0d0d0d]">
                <div className="grid lg:grid-cols-[.42fr_.58fr]">
                  <div className="flex min-h-[340px] flex-col justify-between border-b border-black/10 bg-orange-500 p-7 sm:p-10 lg:min-h-[450px] lg:border-b-0 lg:border-r lg:p-12">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs font-medium tracking-[.18em] text-[#071210]/65">{service.number} / {service.code}</span>
                      <Icon className="h-10 w-10 text-[#071210]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[.15em] text-[#071210]/60">{service.name}</p>
                      <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-.04em] text-[#071210] sm:text-5xl">{isSpanish ? service.promise : service.promiseEn}</h2>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                    <p className="max-w-2xl text-xl leading-8 text-slate-600 dark:text-slate-300">{isSpanish ? service.description : service.descriptionEn}</p>
                    <div className="mt-10">
                      <p className="eyebrow eyebrow-dark">{isSpanish ? 'Capacidades principales' : 'Core capabilities'}</p>
                      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {capabilities.map((capability, index) => <li key={`${service.code}-${index}`} className="flex items-start gap-3 border-b border-black/10 pb-3 text-sm font-semibold dark:border-white/10"><Check className="mt-0.5 h-4 w-4 flex-none text-orange-500" aria-hidden="true" />{capability}</li>)}
                      </ul>
                    </div>
                    <Link
                      to={service.href}
                      className="mt-10 flex items-center justify-between rounded-sm bg-black px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-orange-500 hover:text-black dark:bg-white dark:text-black dark:hover:bg-orange-500"
                      aria-label={isSpanish ? `Explorar ${service.code} en detalle` : `Explore ${service.code} in detail`}
                    >
                      {isSpanish ? `Explorar ${service.code} en detalle` : `Explore ${service.code} in detail`} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="border-y border-black/10 bg-[#e7e7e2] py-24 dark:border-white/10 dark:bg-[#0c0c0c] lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow eyebrow-dark">{isSpanish ? 'Experiencia transversal' : 'Cross-sector experience'}</p><h2 className="section-title mt-5">{isSpanish ? 'Entendemos su contexto operativo.' : 'We understand your operating environment.'}</h2></div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return <div key={industry.id} className="flex min-h-[170px] flex-col justify-between bg-[#f4f4f1] p-5 dark:bg-[#111]"><Icon className="h-6 w-6 text-orange-500" aria-hidden="true" /><p className="max-w-[170px] text-sm font-bold text-black dark:text-white">{isSpanish ? industry.label : industry.labelEn}</p></div>;
            })}
          </div>
        </div>
      </div>
    </section>

    <section className="bg-orange-500 py-20 text-[#071210] lg:py-24">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <h2 className="max-w-4xl font-display text-4xl font-semibold leading-[1] tracking-[-.045em] sm:text-5xl lg:text-6xl">{isSpanish ? 'El punto de partida es entender bien el reto.' : 'Every strong solution starts with a clear understanding of the challenge.'}</h2>
        <Link
          to="/contacto"
          className="inline-flex min-h-14 flex-none items-center justify-center gap-2 rounded-sm bg-black px-6 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
          aria-label={isSpanish ? 'Hablar con el equipo de ingeniería' : 'Talk to our engineering team'}
        >
          {isSpanish ? 'Hablar con ingeniería' : 'Talk to engineering'} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
    </div>
  );
};
