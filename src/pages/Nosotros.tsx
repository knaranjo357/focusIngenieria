import { ArrowRight, Award, CheckCircle, Eye, Mail, MapPin, Phone, Shield, Star, Target, Users } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Button } from '../components/ui/button';
import { Container } from '../components/layout/Container';
import { useCounter } from '../hooks/useCounter';
import { useSite } from '../lib/site-context';

const content = {
  es: {
    heroTitle: 'Más de dos décadas convirtiendo tecnología en confianza',
    heroSubtitle: 'Desde 2003 integramos seguridad, conectividad e innovación para territorios e infraestructuras que no pueden detenerse.',
    heroPrimary: 'Conocer el equipo',
    heroSecondary: 'Ver proyectos',
    aboutKicker: 'Focus Ingeniería / Desde 2003',
    aboutTitle: 'Ingeniería que responde en el mundo real.',
    aboutText: 'Focus Ingeniería integra tecnología para elevar la seguridad, la continuidad y la competitividad de territorios e infraestructuras. Convertimos retos complejos en soluciones llave en mano que los equipos pueden operar y sostener.',
    missionTitle: 'Misión',
    mission: 'Proveer soluciones de ingeniería innovadoras y de alta calidad en seguridad, telecomunicaciones, energía, software y UAS, garantizando la continuidad operativa de nuestros clientes.',
    visionTitle: 'Visión 2030',
    vision: 'Ser referentes en integración de seguridad, infraestructura e innovación digital para entornos más seguros y conectados en Colombia y la región.',
    fieldImageAlt: 'Proyectos e infraestructura desarrollados por Focus Ingeniería',
    experience: 'años de experiencia',
    valuesKicker: 'Criterios de trabajo',
    valuesTitle: 'Principios que se convierten en decisiones.',
    valuesIntro: 'La calidad de una integración también depende de cómo se planea, se comunica y se acompaña.',
    values: [
      { icon: Shield, title: 'Seguridad', description: 'Priorizamos la protección de personas, datos e infraestructuras en cada proyecto.' },
      { icon: Award, title: 'Excelencia', description: 'Aplicamos rigor técnico y operativo para entregar soluciones confiables.' },
      { icon: Eye, title: 'Transparencia', description: 'Mantenemos comunicación clara, procesos abiertos y trazabilidad durante cada etapa.' },
      { icon: Users, title: 'Servicio', description: 'Acompañamos a nuestros clientes antes, durante y después de cada implementación.' },
    ],
    statsKicker: 'Capacidad acumulada',
    statsTitle: 'Experiencia medida en operación.',
    statsIntro: 'Más de dos décadas desplegando y acompañando tecnología en campo.',
    stats: [
      { number: 210, label: 'Proyectos', suffix: '+' },
      { number: 25, label: 'Ciudades', suffix: '+' },
      { number: 22, label: 'Años de experiencia', suffix: '+' },
      { number: 50, label: 'Colaboradores', suffix: '+' },
    ],
    teamKicker: 'Equipo',
    teamTitle: 'Especialistas que integran disciplinas.',
    teamIntro: 'Ingeniería, operación y gestión trabajando como un solo frente para reducir fricción en proyectos complejos.',
    team: [
      { name: 'Carlos Mendoza', role: 'CEO y fundador', description: 'Ingeniero con más de 20 años liderando proyectos de integración tecnológica.' },
      { name: 'Ana Rodríguez', role: 'Directora técnica', description: 'Especialista en arquitecturas de seguridad y sistemas críticos.' },
      { name: 'Miguel Torres', role: 'Director de operaciones', description: 'Experto en gestión de proyectos complejos y equipos multidisciplinarios.' },
      { name: 'Laura Vásquez', role: 'Directora de innovación', description: 'Líder en transformación digital e implementación de soluciones de IA.' },
    ],
    certificationsKicker: 'Gobernanza y cumplimiento',
    certificationsTitle: 'Estándares que respaldan el proceso.',
    certificationsIntro: 'Marcos de referencia para gestionar calidad, seguridad y operación de forma consistente.',
    certifications: [
      'ISO 9001:2015 · Gestión de calidad',
      'ISO 27001:2013 · Seguridad de la información',
      'SG-SST · Seguridad y salud en el trabajo',
      'Certificación UAEAC para operaciones UAS',
      'Registro Nacional de Proveedores',
      'Cumplimiento de la Ley 1581 de 2012 y GDPR',
    ],
    testimonialsKicker: 'Relaciones de largo plazo',
    testimonialsTitle: 'La confianza se construye durante la operación.',
    testimonialsIntro: 'La medida más exigente de una solución es su desempeño una vez entra en servicio.',
    testimonials: [
      { name: 'María González', role: 'Secretaria de Seguridad', organization: 'Alcaldía de Bucaramanga', content: 'Focus Ingeniería transformó nuestra capacidad de respuesta. La integración nos permitió operar con más contexto y coordinación.', rating: 5 },
      { name: 'Roberto Silva', role: 'Gerente de Infraestructura', organization: 'EPM Telecomunicaciones', content: 'La calidad técnica y el acompañamiento continuo convirtieron a Focus en un aliado confiable para nuestra operación.', rating: 5 },
      { name: 'Carmen Ruiz', role: 'Directora de TI', organization: 'Universidad Pontificia Bolivariana', content: 'Su enfoque integral nos permitió modernizar la infraestructura con una ruta clara de implementación y soporte.', rating: 5 },
    ],
    coverageKicker: 'Capacidad de despliegue',
    coverageTitle: 'Recursos para acompañar todo el ciclo.',
    coverageIntro: 'Desde la validación técnica hasta la operación y el mantenimiento en campo.',
    coverage: [
      { icon: Users, title: 'Cuadrillas especializadas', description: 'Equipos técnicos certificados para instalación y mantenimiento.' },
      { icon: Award, title: 'Laboratorio de pruebas', description: 'Validación de equipos y configuraciones antes del despliegue.' },
      { icon: Shield, title: 'NOC / SOC', description: 'Monitoreo y soporte para sistemas críticos.' },
      { icon: MapPin, title: 'Cobertura nacional', description: 'Capacidad de atención en las principales ciudades de Colombia.' },
    ],
    officeKicker: 'Sede principal',
    officeTitle: 'Bucaramanga, Santander.',
    addressLabel: 'Dirección',
    phoneLabel: 'Teléfono',
    emailLabel: 'Correo',
    contact: 'Contáctanos',
    officeAlt: 'Sede de Focus Ingeniería en Bucaramanga',
  },
  en: {
    heroTitle: 'More than two decades turning technology into trust',
    heroSubtitle: 'Since 2003, we have integrated security, connectivity and innovation for territories and infrastructure that cannot stop.',
    heroPrimary: 'Meet the team',
    heroSecondary: 'View projects',
    aboutKicker: 'Focus Ingeniería / Since 2003',
    aboutTitle: 'Engineering that performs in the real world.',
    aboutText: 'Focus Ingeniería integrates technology to strengthen the security, continuity and competitiveness of territories and infrastructure. We turn complex challenges into turnkey solutions that teams can operate and sustain.',
    missionTitle: 'Mission',
    mission: 'To provide innovative, high-quality engineering solutions in security, telecommunications, energy, software and UAS while safeguarding our clients’ operational continuity.',
    visionTitle: '2030 vision',
    vision: 'To become a benchmark in the integration of security, infrastructure and digital innovation for safer, better-connected environments across Colombia and the region.',
    fieldImageAlt: 'Projects and infrastructure delivered by Focus Ingeniería',
    experience: 'years of experience',
    valuesKicker: 'How we work',
    valuesTitle: 'Principles that become decisions.',
    valuesIntro: 'The quality of an integration also depends on how it is planned, communicated and supported.',
    values: [
      { icon: Shield, title: 'Security', description: 'We prioritize the protection of people, data and infrastructure in every project.' },
      { icon: Award, title: 'Excellence', description: 'We apply technical and operational rigor to deliver reliable solutions.' },
      { icon: Eye, title: 'Transparency', description: 'We maintain clear communication, open processes and traceability through every stage.' },
      { icon: Users, title: 'Service', description: 'We support our clients before, during and after each implementation.' },
    ],
    statsKicker: 'Accumulated capability',
    statsTitle: 'Experience measured in operation.',
    statsIntro: 'More than two decades deploying and supporting technology in the field.',
    stats: [
      { number: 210, label: 'Projects', suffix: '+' },
      { number: 25, label: 'Cities', suffix: '+' },
      { number: 22, label: 'Years of experience', suffix: '+' },
      { number: 50, label: 'Team members', suffix: '+' },
    ],
    teamKicker: 'Team',
    teamTitle: 'Specialists who integrate disciplines.',
    teamIntro: 'Engineering, operations and management working as one front to reduce friction in complex projects.',
    team: [
      { name: 'Carlos Mendoza', role: 'CEO and founder', description: 'Engineer with more than 20 years leading technology integration projects.' },
      { name: 'Ana Rodríguez', role: 'Technical director', description: 'Specialist in security architectures and critical systems.' },
      { name: 'Miguel Torres', role: 'Operations director', description: 'Expert in complex project management and multidisciplinary teams.' },
      { name: 'Laura Vásquez', role: 'Innovation director', description: 'Leader in digital transformation and AI solution implementation.' },
    ],
    certificationsKicker: 'Governance and compliance',
    certificationsTitle: 'Standards that support the process.',
    certificationsIntro: 'Reference frameworks for managing quality, security and operations consistently.',
    certifications: [
      'ISO 9001:2015 · Quality management',
      'ISO 27001:2013 · Information security',
      'SG-SST · Occupational health and safety',
      'UAEAC certification for UAS operations',
      'National Supplier Registry',
      'Compliance with Colombian Law 1581 of 2012 and GDPR',
    ],
    testimonialsKicker: 'Long-term relationships',
    testimonialsTitle: 'Trust is built during operation.',
    testimonialsIntro: 'The most demanding measure of a solution is how it performs once it enters service.',
    testimonials: [
      { name: 'María González', role: 'Secretary of Security', organization: 'City of Bucaramanga', content: 'Focus Ingeniería transformed our response capability. The integration allowed us to operate with greater context and coordination.', rating: 5 },
      { name: 'Roberto Silva', role: 'Infrastructure manager', organization: 'EPM Telecommunications', content: 'Technical quality and ongoing support made Focus a trusted partner for our operation.', rating: 5 },
      { name: 'Carmen Ruiz', role: 'IT director', organization: 'Universidad Pontificia Bolivariana', content: 'Their integrated approach helped us modernize the infrastructure with a clear implementation and support path.', rating: 5 },
    ],
    coverageKicker: 'Deployment capability',
    coverageTitle: 'Resources to support the full cycle.',
    coverageIntro: 'From technical validation to field operation and maintenance.',
    coverage: [
      { icon: Users, title: 'Specialized field teams', description: 'Certified technical teams for installation and maintenance.' },
      { icon: Award, title: 'Testing laboratory', description: 'Validation of equipment and configurations before deployment.' },
      { icon: Shield, title: 'NOC / SOC', description: 'Monitoring and support for critical systems.' },
      { icon: MapPin, title: 'National coverage', description: 'Service capability across Colombia’s main cities.' },
    ],
    officeKicker: 'Head office',
    officeTitle: 'Bucaramanga, Santander.',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    contact: 'Contact us',
    officeAlt: 'Focus Ingeniería office in Bucaramanga',
  },
} as const;

const Stat = ({ number, label, suffix }: { number: number; label: string; suffix: string }) => {
  const count = useCounter(number, 2000, true);
  return (
    <div className="border-b border-r border-black/20 py-8 pr-4 lg:py-10">
      <strong className="block text-4xl font-semibold tracking-[-.05em] sm:text-5xl">{count}{suffix}</strong>
      <span className="mt-3 block text-sm font-medium uppercase tracking-[.08em]">{label}</span>
    </div>
  );
};

export const Nosotros = () => {
  const { locale } = useSite();
  const t = content[locale];
  const route = (path: string) => locale === 'en' ? '/en' + path : path;

  return (
    <div className="min-h-screen bg-[#f6f6f2] pt-16 text-slate-950 dark:bg-[#080a09] dark:text-white">
      <VideoHero videoSrc="" posterSrc="/media/hero-projects.webp" title={t.heroTitle} subtitle={t.heroSubtitle}>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400">
            <a href="#equipo" className="flex items-center" aria-label={t.heroPrimary}>{t.heroPrimary}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black">
            <a href={route('/proyectos')} aria-label={t.heroSecondary}>{t.heroSecondary}</a>
          </Button>
        </div>
      </VideoHero>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.aboutKicker}</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-.04em] sm:text-5xl lg:text-6xl">{t.aboutTitle}</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.aboutText}</p>
              <div className="mt-10 border-t border-slate-300 dark:border-white/15">
                <div className="grid gap-4 border-b border-slate-300 py-6 dark:border-white/15 sm:grid-cols-[48px_1fr]">
                  <Target className="h-6 w-6 text-orange-500" aria-hidden="true" />
                  <div><h3 className="text-xl font-semibold">{t.missionTitle}</h3><p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{t.mission}</p></div>
                </div>
                <div className="grid gap-4 border-b border-slate-300 py-6 dark:border-white/15 sm:grid-cols-[48px_1fr]">
                  <Eye className="h-6 w-6 text-orange-500" aria-hidden="true" />
                  <div><h3 className="text-xl font-semibold">{t.visionTitle}</h3><p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{t.vision}</p></div>
                </div>
              </div>
            </div>
            <figure className="relative border border-slate-300 bg-black p-2 dark:border-white/15">
              <img src="https://focusingenieria.com/wp-content/uploads/2025/08/PROYECTOS-1.png" alt={t.fieldImageAlt} className="aspect-[4/5] w-full object-cover grayscale" />
              <figcaption className="absolute bottom-6 left-6 bg-orange-500 px-5 py-4 text-[#080a09]">
                <strong className="block text-3xl">22+</strong><span className="text-xs font-semibold uppercase tracking-[.12em]">{t.experience}</span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-400">{t.valuesKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.valuesTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-400 lg:justify-self-end">{t.valuesIntro}</p>
          </div>
          <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {t.values.map((value, index) => {
              const Icon = value.icon;
              return (
                <article key={value.title} className="min-h-[300px] border-b border-r border-white/15 p-7">
                  <div className="flex items-center justify-between"><span className="font-mono text-xs text-orange-400">0{index + 1}</span><Icon className="h-6 w-6 text-orange-500" aria-hidden="true" /></div>
                  <h3 className="mt-16 text-2xl font-semibold">{value.title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{value.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-orange-500 py-16 text-[#080a09] lg:py-20">
        <Container>
          <div className="grid gap-6 border-b border-black/25 pb-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em]">{t.statsKicker}</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.statsTitle}</h2></div>
            <p className="max-w-xl leading-7 lg:justify-self-end">{t.statsIntro}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">{t.stats.map((stat) => <Stat key={stat.label} {...stat} />)}</div>
        </Container>
      </section>

      <section id="equipo" className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.teamKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.teamTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.teamIntro}</p>
          </div>
          <div className="mt-12 border-t border-slate-300 dark:border-white/15">
            {t.team.map((member, index) => (
              <article key={member.name} className="grid gap-4 border-b border-slate-300 py-7 dark:border-white/15 md:grid-cols-[64px_1fr_1.2fr] md:items-center">
                <span className="font-mono text-xs text-orange-600 dark:text-orange-400">0{index + 1}</span>
                <div><h3 className="text-xl font-semibold">{member.name}</h3><p className="mt-1 text-sm font-medium text-orange-600 dark:text-orange-400">{member.role}</p></div>
                <p className="leading-7 text-slate-600 dark:text-slate-300">{member.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-[#0d100f] lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.certificationsKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.certificationsTitle}</h2><p className="mt-6 max-w-xl leading-7 text-slate-600 dark:text-slate-300">{t.certificationsIntro}</p></div>
            <ul className="border-t border-slate-300 dark:border-white/15">
              {t.certifications.map((cert, index) => <li key={cert} className="flex items-center gap-4 border-b border-slate-300 py-5 dark:border-white/15"><span className="font-mono text-xs text-orange-600 dark:text-orange-400">0{index + 1}</span><CheckCircle className="h-5 w-5 text-orange-500" aria-hidden="true" /><span className="font-medium">{cert}</span></li>)}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-400">{t.testimonialsKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.testimonialsTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-400 lg:justify-self-end">{t.testimonialsIntro}</p>
          </div>
          <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-3">
            {t.testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="flex min-h-[340px] flex-col border-b border-r border-white/15 p-7">
                <div className="flex gap-1" aria-label={locale === 'en' ? 'Five-star rating' : 'Calificación de cinco estrellas'}>{Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} className="h-4 w-4 fill-orange-500 text-orange-500" aria-hidden="true" />)}</div>
                <p className="mt-10 flex-1 text-lg leading-8 text-slate-200">“{testimonial.content}”</p>
                <footer className="mt-8 border-t border-white/15 pt-5"><cite className="not-italic font-semibold">{testimonial.name}</cite><p className="mt-1 text-sm text-orange-400">{testimonial.role}</p><p className="text-sm text-slate-500">{testimonial.organization}</p></footer>
              </blockquote>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.coverageKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.coverageTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.coverageIntro}</p>
          </div>
          <div className="mt-12 grid border-l border-t border-slate-300 dark:border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {t.coverage.map((item, index) => {
              const Icon = item.icon;
              return <article key={item.title} className="min-h-[280px] border-b border-r border-slate-300 bg-white p-7 dark:border-white/15 dark:bg-[#0d100f]"><div className="flex items-center justify-between"><span className="font-mono text-xs text-orange-600 dark:text-orange-400">0{index + 1}</span><Icon className="h-6 w-6 text-orange-500" aria-hidden="true" /></div><h3 className="mt-14 text-xl font-semibold">{item.title}</h3><p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p></article>;
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-[#0d100f] lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.officeKicker}</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.officeTitle}</h2>
              <div className="mt-10 border-t border-slate-300 dark:border-white/15">
                <div className="flex gap-4 border-b border-slate-300 py-5 dark:border-white/15"><MapPin className="h-5 w-5 text-orange-500" aria-hidden="true" /><div><h3 className="font-semibold">{t.addressLabel}</h3><p className="mt-1 text-slate-600 dark:text-slate-300">Calle 21 No. 18-16, Barrio Alarcón<br />Bucaramanga, Santander, Colombia</p></div></div>
                <div className="flex gap-4 border-b border-slate-300 py-5 dark:border-white/15"><Phone className="h-5 w-5 text-orange-500" aria-hidden="true" /><div><h3 className="font-semibold">{t.phoneLabel}</h3><a href="tel:+573209802552" className="mt-1 block text-slate-600 hover:text-orange-600 dark:text-slate-300">+57 320 980 2552</a></div></div>
                <div className="flex gap-4 border-b border-slate-300 py-5 dark:border-white/15"><Mail className="h-5 w-5 text-orange-500" aria-hidden="true" /><div><h3 className="font-semibold">{t.emailLabel}</h3><a href="mailto:contacto@focusingenieria.com" className="mt-1 block text-slate-600 hover:text-orange-600 dark:text-slate-300">contacto@focusingenieria.com</a></div></div>
              </div>
              <Button size="lg" className="mt-8 rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400"><a href={route('/contacto')} className="flex items-center">{t.contact}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></a></Button>
            </div>
            <figure className="border border-slate-300 bg-black p-2 dark:border-white/15"><img src="https://focusingenieria.com/wp-content/uploads/2025/04/Captura-de-pantalla-2025-04-29-a-las-6.21.56-p.m.png" alt={t.officeAlt} className="aspect-[4/3] w-full object-cover grayscale" /></figure>
          </div>
        </Container>
      </section>
    </div>
  );
};
