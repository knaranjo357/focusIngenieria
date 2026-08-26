import type { CSSProperties } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  MapPin,
  Plane,
  RadioTower,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    code: 'SAC',
    number: '01',
    title: 'Smart Security',
    icon: ShieldCheck,
    description: 'Protegemos personas, activos e infraestructura con ecosistemas de seguridad integrados y operación centralizada.',
    features: ['Videovigilancia e IA', 'Control de acceso', 'Centros de comando'],
    href: '/servicios/sac',
    accent: '#ff7417',
  },
  {
    code: 'MET',
    number: '02',
    title: 'City Solutions',
    icon: RadioTower,
    description: 'Conectamos territorios con infraestructura robusta para movilidad, telecomunicaciones, energía y ciudades inteligentes.',
    features: ['Fibra y zonas WiFi', 'Tráfico inteligente', 'Energía y alumbrado'],
    href: '/servicios/met',
    accent: '#21c7b7',
  },
  {
    code: 'SIAC',
    number: '03',
    title: 'Smart Innovation',
    icon: Cpu,
    description: 'Convertimos datos y procesos en capacidades digitales seguras, escalables y diseñadas alrededor del negocio.',
    features: ['Software a medida', 'Cloud y ciberseguridad', 'Analítica e IA'],
    href: '/servicios/siac',
    accent: '#b8df4a',
  },
  {
    code: 'UAS',
    number: '04',
    title: 'SkyGuard',
    icon: Plane,
    description: 'Extendemos la capacidad operativa al espacio aéreo con sistemas no tripulados, inspección y contramedidas.',
    features: ['Operación con drones', 'Inspección técnica', 'Sistemas antidrones'],
    href: '/servicios/uas',
    accent: '#75a7ff',
  },
];

const process = [
  { number: '01', title: 'Entendemos el entorno', text: 'Leemos el reto operativo, la infraestructura existente y los riesgos que importan.' },
  { number: '02', title: 'Diseñamos la solución', text: 'Integramos tecnologías compatibles con criterio técnico, financiero y de escalabilidad.' },
  { number: '03', title: 'Implementamos en campo', text: 'Coordinamos suministro, instalación, puesta a punto y transferencia de conocimiento.' },
  { number: '04', title: 'Acompañamos la operación', text: 'Medimos, mantenemos y evolucionamos la solución durante todo su ciclo de vida.' },
];

const projects = [
  {
    category: 'Seguridad ciudadana',
    title: 'Ecosistemas de videovigilancia para territorios más seguros',
    location: 'Santander, Colombia',
    image: '/media/project-cameras.webp',
    imagePosition: 'center 35%',
  },
  {
    category: 'Conectividad pública',
    title: 'Infraestructura tecnológica que conecta comunidades',
    location: 'Bucaramanga y área metropolitana',
    image: '/media/project-security.webp',
    imagePosition: 'center',
  },
  {
    category: 'Infraestructura inteligente',
    title: 'Tecnología desplegada donde la ciudad la necesita',
    location: 'Proyectos a nivel nacional',
    image: '/media/project-city.webp',
    imagePosition: 'center',
  },
];

export const Home = () => {
  return (
    <div className="overflow-hidden">
      <section className="hero-shell">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="mx-auto grid min-h-[880px] max-w-[1440px] items-center gap-16 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:px-12 lg:pb-24 lg:pt-36">
          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="status-dot" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">Ingeniería colombiana · desde 2003</span>
            </div>

            <h1 className="max-w-[760px] font-display text-[clamp(3.15rem,6.6vw,7rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-white">
              Tecnología que <span className="text-orange-400">protege.</span><br />
              Ingeniería que transforma.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Diseñamos, integramos y operamos soluciones de seguridad, conectividad, innovación digital y sistemas aéreos para territorios e infraestructuras que no pueden detenerse.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/contacto" className="button-primary">Cuéntenos su reto <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/proyectos" className="button-secondary">Explorar proyectos <ArrowRight className="h-4 w-4" /></Link>
            </div>

            <div className="mt-14 grid max-w-xl grid-cols-3 border-y border-white/10 py-5">
              <div><strong className="metric-mini">210+</strong><span className="metric-label">Proyectos</span></div>
              <div className="border-x border-white/10 px-5"><strong className="metric-mini">25+</strong><span className="metric-label">Ciudades</span></div>
              <div className="pl-5"><strong className="metric-mini">22+</strong><span className="metric-label">Años</span></div>
            </div>
          </div>

          <div className="relative mx-auto hidden h-[650px] w-full max-w-[610px] lg:block">
            <div className="hero-image-frame">
              <img src="/media/hero-projects.webp" alt="Proyectos de seguridad, conectividad y movilidad de Focus Ingeniería" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071210]/80 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
                <div><span className="eyebrow">Capacidad en campo</span><p className="mt-2 max-w-[280px] text-xl font-medium leading-tight text-white">Del diseño a la operación, una sola ingeniería.</p></div>
                <ArrowDownRight className="h-9 w-9 text-orange-400" />
              </div>
            </div>
            <div className="hero-orbit" aria-hidden="true"><span>FOCUS / INTEGRACIÓN / 360°</span></div>
            <div className="hero-data-card">
              <div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-widest text-slate-500">ESTADO DEL SISTEMA</span><span className="status-dot" /></div>
              <div className="mt-5 flex items-end justify-between"><div><p className="text-3xl font-semibold text-white">100%</p><p className="mt-1 text-xs text-slate-400">Compromiso con el proyecto</p></div><Sparkles className="h-5 w-5 text-orange-400" /></div>
            </div>
          </div>
        </div>

        <div className="border-y border-white/10 bg-white/[0.025]">
          <div className="marquee-track py-4">
            {['Seguridad electrónica', 'Telecomunicaciones', 'Ciudades inteligentes', 'Software e IA', 'Ciberseguridad', 'Sistemas no tripulados', 'Energía'].map((item) => (
              <span key={item} className="marquee-item"><span className="h-1.5 w-1.5 rounded-full bg-orange-400" />{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="section-light py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
            <div>
              <p className="eyebrow eyebrow-dark">Cuatro capacidades · una visión</p>
              <h2 className="section-title mt-5">Integramos el sistema completo.</h2>
            </div>
            <div className="lg:pl-20">
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                No vendemos piezas aisladas. Combinamos infraestructura, plataformas, datos y acompañamiento experto para resolver retos complejos con una sola arquitectura.
              </p>
              <Link to="/servicios" className="text-link mt-6">Ver portafolio completo <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.code}
                  to={service.href}
                  className="service-panel group"
                  style={{ '--accent': service.accent } as CSSProperties}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[0.22em] text-slate-400">{service.number} / {service.code}</span>
                    <div className="service-icon"><Icon className="h-6 w-6" /></div>
                  </div>
                  <div className="mt-16">
                    <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{service.title}</h3>
                    <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
                    <ul className="mt-7 grid gap-2 sm:grid-cols-3">
                      {service.features.map((feature) => <li key={feature} className="flex items-center gap-2 text-xs font-medium"><Check className="h-3.5 w-3.5 text-[var(--accent)]" />{feature}</li>)}
                    </ul>
                  </div>
                  <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-white/10">
                    <span className="text-sm font-semibold">Conocer la unidad</span><ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0a1714] py-24 text-white lg:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:px-12">
          <div className="relative min-h-[540px] lg:min-h-[720px]">
            <img src="/media/project-city.webp" alt="Instalación técnica de infraestructura de seguridad urbana" className="absolute inset-0 h-full w-full rounded-[2rem] object-cover" />
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/15 bg-[#081310]/80 p-6 backdrop-blur-lg">
              <p className="eyebrow">Principio Focus</p>
              <p className="mt-3 text-xl font-medium leading-snug">La tecnología solo crea valor cuando funciona en el mundo real.</p>
            </div>
          </div>

          <div className="lg:pl-8">
            <p className="eyebrow">Método de integración</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">Una ruta clara del reto al resultado.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">Articulamos estrategia, ingeniería y ejecución para reducir fricción, anticipar riesgos y entregar soluciones que su equipo puede operar.</p>
            <div className="mt-12 border-t border-white/10">
              {process.map((item) => (
                <div key={item.number} className="process-row">
                  <span className="font-mono text-xs text-orange-400">{item.number}</span>
                  <div><h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">{item.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-orange-500 text-[#081310]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {[
            ['210+', 'proyectos realizados'],
            ['25+', 'ciudades impactadas'],
            ['22+', 'años de experiencia'],
            ['30+', 'clientes que confían'],
          ].map(([value, label], index) => (
            <div key={label} className={`stat-block ${index % 2 ? 'border-l border-black/20' : ''} ${index > 1 ? 'border-t border-black/20 lg:border-t-0' : ''} ${index > 0 ? 'lg:border-l lg:border-black/20' : ''}`}>
              <strong>{value}</strong><span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-light py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div><p className="eyebrow eyebrow-dark">Trabajo que habla por nosotros</p><h2 className="section-title mt-5 max-w-3xl">Ingeniería desplegada en el territorio.</h2></div>
            <Link to="/proyectos" className="button-dark">Ver todos los proyectos <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_.65fr] lg:grid-rows-2">
            {projects.map((project, index) => (
              <Link key={project.title} to="/proyectos" className={`project-card group ${index === 0 ? 'lg:row-span-2 lg:h-[625px]' : 'lg:h-[300px]'}`}>
                <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" style={{ objectPosition: project.imagePosition }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06100e] via-[#06100e]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-orange-300"><span>{project.category}</span></div>
                  <h3 className="max-w-2xl font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">{project.title}</h3>
                  <p className="mt-4 flex items-center gap-2 text-sm text-slate-300"><MapPin className="h-4 w-4 text-orange-400" />{project.location}</p>
                </div>
                <div className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-[#071210] transition-transform group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#dfe7dc] py-24 dark:bg-[#10201c] lg:py-32">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(7,18,16,.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,18,16,.12)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <p className="eyebrow eyebrow-dark">¿Tiene un reto en mente?</p>
              <h2 className="mt-6 max-w-5xl font-display text-[clamp(3rem,6vw,6.8rem)] font-semibold leading-[.94] tracking-[-0.055em] text-[#071210] dark:text-white">
                Construyamos una solución que esté lista para el mundo real.
              </h2>
            </div>
            <div className="lg:pb-3">
              <p className="max-w-md text-lg leading-8 text-slate-600 dark:text-slate-300">Cuéntenos qué necesita proteger, conectar o transformar. Nuestro equipo convertirá el reto en una ruta técnica clara.</p>
              <Link to="/contacto" className="button-primary mt-8">Iniciar conversación <ArrowUpRight className="h-4 w-4" /></Link>
              <p className="mt-5 text-xs text-slate-500">Atendemos proyectos en Colombia y Latinoamérica.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
