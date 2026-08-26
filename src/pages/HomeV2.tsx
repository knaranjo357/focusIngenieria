import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Crosshair,
  MapPin,
  Plane,
  RadioTower,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../lib/site-context';

const serviceUnits = [
  {
    number: '01',
    code: 'SAC',
    name: 'Smart Security',
    icon: ShieldCheck,
    href: '/servicios/sac',
    es: {
      descriptor: 'Seguridad que entiende el entorno.',
      description: 'Videovigilancia con analítica, control de acceso, detección de incendios, centros de comando y protección perimetral bajo una arquitectura operable.',
      capabilities: ['CCTV + analítica IA', 'Control de acceso', 'Centros de comando'],
    },
    en: {
      descriptor: 'Security that understands its environment.',
      description: 'AI-enabled video surveillance, access control, fire detection, command centers and perimeter protection in one operable architecture.',
      capabilities: ['CCTV + AI analytics', 'Access control', 'Command centers'],
    },
  },
  {
    number: '02',
    code: 'MET',
    name: 'City Solutions',
    icon: RadioTower,
    href: '/servicios/met',
    es: {
      descriptor: 'Territorios conectados de punta a punta.',
      description: 'Redes de fibra óptica, zonas WiFi, semaforización, alumbrado y energía inteligente para ciudades que toman mejores decisiones.',
      capabilities: ['Fibra + WiFi público', 'Movilidad inteligente', 'Energía y alumbrado'],
    },
    en: {
      descriptor: 'End-to-end connected territories.',
      description: 'Fiber-optic networks, public WiFi, smart traffic, lighting and energy systems for cities that make better decisions.',
      capabilities: ['Fiber + public WiFi', 'Smart mobility', 'Energy and lighting'],
    },
  },
  {
    number: '03',
    code: 'SIAC',
    name: 'Smart Innovation',
    icon: Cpu,
    href: '/servicios/siac',
    es: {
      descriptor: 'Lo digital convertido en capacidad real.',
      description: 'Software a medida, integración de sistemas, nube, datos, inteligencia artificial y ciberseguridad alineados con la operación.',
      capabilities: ['Software a medida', 'Cloud + ciberseguridad', 'Datos + inteligencia artificial'],
    },
    en: {
      descriptor: 'Digital technology turned into real capability.',
      description: 'Custom software, systems integration, cloud, data, artificial intelligence and cybersecurity aligned with your operation.',
      capabilities: ['Custom software', 'Cloud + cybersecurity', 'Data + artificial intelligence'],
    },
  },
  {
    number: '04',
    code: 'UAS',
    name: 'SkyGuard',
    icon: Plane,
    href: '/servicios/uas',
    es: {
      descriptor: 'Más alcance. Mejor información. Menos riesgo.',
      description: 'Inspección aérea, fotogrametría, termografía, monitoreo y sistemas antidrones para operaciones e infraestructura crítica.',
      capabilities: ['Inspección con drones', 'Fotogrametría + termografía', 'Detección antidrones'],
    },
    en: {
      descriptor: 'More reach. Better intelligence. Less risk.',
      description: 'Aerial inspection, photogrammetry, thermography, monitoring and counter-UAS systems for critical operations and infrastructure.',
      capabilities: ['Drone inspections', 'Photogrammetry + thermography', 'Counter-UAS detection'],
    },
  },
];

const projectCards = [
  {
    image: '/media/project-cameras.webp',
    es: ['Seguridad ciudadana', 'Videovigilancia metropolitana', 'Santander, Colombia'],
    en: ['Public safety', 'Metropolitan video surveillance', 'Santander, Colombia'],
  },
  {
    image: '/media/project-security.webp',
    es: ['Conectividad pública', 'Infraestructura que conecta comunidades', 'Área metropolitana de Bucaramanga'],
    en: ['Public connectivity', 'Infrastructure that connects communities', 'Bucaramanga metropolitan area'],
  },
  {
    image: '/media/project-city.webp',
    es: ['Infraestructura inteligente', 'Tecnología desplegada en el territorio', 'Cobertura nacional'],
    en: ['Smart infrastructure', 'Technology deployed in the field', 'Nationwide coverage'],
  },
];

const sectorTerms = {
  es: ['Gobierno y territorio', 'Infraestructura crítica', 'Movilidad y transporte', 'Industria y logística', 'Energía y utilities', 'Educación y campus', 'Salud', 'Construcción'],
  en: ['Government and cities', 'Critical infrastructure', 'Mobility and transport', 'Industry and logistics', 'Energy and utilities', 'Education and campuses', 'Healthcare', 'Construction'],
};

export const HomeV2 = () => {
  const { locale } = useSite();
  const es = locale === 'es';

  const process = es ? [
    ['01', 'Leemos el entorno', 'Riesgos, infraestructura, usuarios, restricciones y objetivos medibles.'],
    ['02', 'Trazamos la arquitectura', 'Tecnologías compatibles, alcance, fases, inversión y continuidad.'],
    ['03', 'Ejecutamos en campo', 'Suministro, instalación, integración, pruebas y transferencia.'],
    ['04', 'Sostenemos la operación', 'Soporte, mantenimiento, métricas y evolución del sistema.'],
  ] : [
    ['01', 'We read the environment', 'Risks, infrastructure, users, constraints and measurable goals.'],
    ['02', 'We map the architecture', 'Compatible technologies, scope, phases, investment and continuity.'],
    ['03', 'We execute in the field', 'Supply, installation, integration, testing and knowledge transfer.'],
    ['04', 'We sustain the operation', 'Support, maintenance, metrics and system evolution.'],
  ];

  return (
    <div className="home-v2">
      <section className="command-hero">
        <div className="command-grid" aria-hidden="true" />
        <div className="command-hero-layout">
          <div className="command-copy">
            <div className="system-status"><span />{es ? 'Ingeniería colombiana / sistema activo desde 2003' : 'Colombian engineering / system online since 2003'}</div>
            <h1>
              {es ? <>Tecnología que <em>protege.</em><br />Ingeniería que responde.</> : <>Technology that <em>protects.</em><br />Engineering that performs.</>}
            </h1>
            <p>{es
              ? 'Diseñamos e integramos seguridad, conectividad, software y sistemas aéreos para territorios e infraestructuras que no pueden detenerse.'
              : 'We design and integrate security, connectivity, software and unmanned systems for territories and infrastructure that cannot stop.'}</p>
            <div className="command-actions">
              <Link to="/contacto" className="button-primary">{es ? 'Plantee el reto' : 'Share your challenge'} <ArrowUpRight /></Link>
              <Link to="/proyectos" className="button-secondary">{es ? 'Ver evidencia' : 'See the evidence'} <ArrowRight /></Link>
            </div>
            <div className="command-metrics">
              <div><strong>210+</strong><span>{es ? 'proyectos ejecutados' : 'projects delivered'}</span></div>
              <div><strong>25+</strong><span>{es ? 'ciudades impactadas' : 'cities reached'}</span></div>
              <div><strong>22+</strong><span>{es ? 'años integrando' : 'years integrating'}</span></div>
            </div>
          </div>

          <div className="command-visual">
            <figure>
              <img src="/media/hero-projects.webp" alt={es ? 'Ingeniería de campo de Focus Ingeniería' : 'Focus Ingeniería field engineering'} fetchPriority="high" />
              <figcaption><span>FIELD / 001</span><strong>{es ? 'Del diseño a la operación.' : 'From design to operation.'}</strong></figcaption>
            </figure>
            <div className="crosshair" aria-hidden="true"><Crosshair /></div>
            <div className="telemetry-card">
              <span>{es ? 'TELEMETRÍA DE ENTREGA' : 'DELIVERY TELEMETRY'}</span>
              <strong>360°</strong>
              <small>{es ? 'Una ingeniería. Todo el ciclo.' : 'One team. The whole lifecycle.'}</small>
            </div>
          </div>
        </div>
        <a href="#arquitectura" className="hero-scroll"><ArrowDown /> {es ? 'Explorar sistema' : 'Explore system'}</a>
      </section>

      <div className="capability-ticker" aria-label={es ? 'Capacidades principales' : 'Core capabilities'}>
        {[...(es ? ['Seguridad electrónica', 'Fibra óptica', 'Ciudades inteligentes', 'Software a medida', 'Ciberseguridad', 'Drones', 'Inteligencia artificial'] : ['Electronic security', 'Fiber optics', 'Smart cities', 'Custom software', 'Cybersecurity', 'Drones', 'Artificial intelligence']), ...(es ? ['Seguridad electrónica', 'Fibra óptica', 'Ciudades inteligentes'] : ['Electronic security', 'Fiber optics', 'Smart cities'])].map((item, index) => <span key={`${item}-${index}`}><i />{item}</span>)}
      </div>

      <section id="arquitectura" className="architecture-section">
        <header className="section-heading-technical">
          <div><span>01 / {es ? 'ARQUITECTURA' : 'ARCHITECTURE'}</span><span>04 {es ? 'UNIDADES' : 'UNITS'}</span></div>
          <h2>{es ? 'Un sistema completo. No una colección de piezas.' : 'A complete system. Not a collection of parts.'}</h2>
          <p>{es ? 'Conectamos infraestructura, plataformas, datos y acompañamiento experto bajo una sola responsabilidad técnica.' : 'We connect infrastructure, platforms, data and expert lifecycle support under one technical responsibility.'}</p>
        </header>

        <div className="service-ledger">
          {serviceUnits.map((unit) => {
            const copy = unit[locale];
            const Icon = unit.icon;
            return (
              <Link to={unit.href} className="service-ledger-row" key={unit.code}>
                <span className="ledger-number">{unit.number}</span>
                <div className="ledger-title"><Icon /><span>{unit.code}</span><strong>{unit.name}</strong></div>
                <div className="ledger-copy"><h3>{copy.descriptor}</h3><p>{copy.description}</p></div>
                <ul>{copy.capabilities.map((item) => <li key={item}><Check />{item}</li>)}</ul>
                <ArrowUpRight className="ledger-arrow" />
              </Link>
            );
          })}
        </div>
        <Link to="/servicios" className="architecture-link">{es ? 'Abrir portafolio técnico completo' : 'Open the full technical portfolio'} <ArrowUpRight /></Link>
      </section>

      <section className="field-method">
        <div className="field-method-image">
          <img src="/media/project-city.webp" alt={es ? 'Despliegue de infraestructura tecnológica en Colombia' : 'Technology infrastructure deployment in Colombia'} loading="lazy" decoding="async" />
          <div className="image-coordinate"><span>FIELD / CO-68001</span><strong>{es ? 'La tecnología crea valor cuando funciona en el mundo real.' : 'Technology creates value when it works in the real world.'}</strong></div>
        </div>
        <div className="field-method-copy">
          <div className="technical-label">02 / {es ? 'MÉTODO FOCUS' : 'FOCUS METHOD'}</div>
          <h2>{es ? 'Del reto a una operación que su equipo domina.' : 'From challenge to an operation your team can own.'}</h2>
          <p>{es ? 'Una ruta verificable reduce improvisación, integra responsables y deja capacidad instalada, no dependencia.' : 'A verifiable path reduces improvisation, aligns stakeholders and builds capability—not dependency.'}</p>
          <ol>{process.map(([number, title, text]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="proof-band">
        {[
          ['210+', es ? 'proyectos realizados' : 'projects delivered'],
          ['25+', es ? 'ciudades impactadas' : 'cities reached'],
          ['22+', es ? 'años de experiencia' : 'years of experience'],
          ['30+', es ? 'clientes que confían' : 'trusted clients'],
        ].map(([value, label], index) => <div key={label}><span>0{index + 1}</span><strong>{value}</strong><small>{label}</small></div>)}
      </section>

      <section className="sector-section">
        <header className="section-heading-technical compact">
          <div><span>03 / {es ? 'COBERTURA SEMÁNTICA' : 'SECTOR COVERAGE'}</span><span>08 {es ? 'SECTORES' : 'SECTORS'}</span></div>
          <h2>{es ? 'Tecnología contextual, para operaciones distintas.' : 'Context-aware technology for different operations.'}</h2>
          <p>{es ? 'Cada sector cambia el riesgo, la regulación, el entorno y la forma de operar. La arquitectura también debe cambiar.' : 'Every sector changes the risk, regulation, environment and operating model. The architecture must change with it.'}</p>
        </header>
        <div className="sector-index">{sectorTerms[locale].map((sector, index) => <div key={sector}><span>{String(index + 1).padStart(2, '0')}</span><strong>{sector}</strong><ArrowUpRight /></div>)}</div>
      </section>

      <section className="project-evidence">
        <header className="section-heading-technical inverse">
          <div><span>04 / {es ? 'EVIDENCIA' : 'EVIDENCE'}</span><span>COLOMBIA</span></div>
          <h2>{es ? 'Ingeniería que ya está operando en el territorio.' : 'Engineering already operating in the field.'}</h2>
          <Link to="/proyectos">{es ? 'Explorar casos' : 'Explore case studies'} <ArrowUpRight /></Link>
        </header>
        <div className="evidence-grid">
          {projectCards.map((project, index) => {
            const [category, title, location] = project[locale];
            return (
              <Link to="/proyectos" key={title} className={`evidence-card evidence-card--${index + 1}`}>
                <img src={project.image} alt={title} loading="lazy" decoding="async" />
                <div className="evidence-overlay" />
                <span>{String(index + 1).padStart(2, '0')} / {category}</span>
                <div><h3>{title}</h3><p><MapPin />{location}</p></div>
                <ArrowUpRight />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="terminal-cta">
        <div className="terminal-code" aria-hidden="true">READY / 01</div>
        <p>{es ? 'SIGUIENTE MOVIMIENTO' : 'NEXT MOVE'}</p>
        <h2>{es ? 'Ponga el reto sobre la mesa.' : 'Put the challenge on the table.'}</h2>
        <div>
          <p>{es ? 'Nuestro equipo lo convierte en alcance, arquitectura y una ruta de ejecución clara.' : 'Our team turns it into scope, architecture and a clear execution path.'}</p>
          <Link to="/contacto" className="button-primary">{es ? 'Hablar con ingeniería' : 'Talk to engineering'} <ArrowUpRight /></Link>
        </div>
      </section>
    </div>
  );
};

