import { ArrowRight, Award, CheckCircle, Eye, Phone, Plane, Shield } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Button } from '../../components/ui/button';
import { Container } from '../../components/layout/Container';
import { useSite } from '../../lib/site-context';

const content = {
  es: {
    heroTitle: 'Operaciones aéreas y control del espacio para misiones críticas',
    heroSubtitle: 'Inspección, monitoreo y protección del espacio aéreo con operaciones certificadas y una lectura precisa del entorno.',
    heroPrimary: 'Consultar operación',
    heroSecondary: 'Ver casos UAS',
    servicesKicker: 'UAS / SkyGuard',
    servicesTitle: 'Visibilidad y respuesta donde el terreno no alcanza.',
    servicesIntro: 'Combinamos plataformas aéreas, sensores, procedimientos y análisis para ejecutar misiones con precisión, seguridad y trazabilidad.',
    services: [
      { icon: Eye, title: 'Inspección con drones', description: 'Monitoreo de infraestructura crítica con precisión y menor exposición del personal.', features: ['Torres', 'Líneas eléctricas', 'Puentes y viaductos', 'Termografía'] },
      { icon: Plane, title: 'Monitoreo ambiental', description: 'Vigilancia territorial y seguimiento de recursos naturales.', features: ['Deforestación', 'Calidad del aire', 'Recursos hídricos', 'Fauna silvestre'] },
      { icon: Shield, title: 'Soluciones antidrones', description: 'Detección y respuesta coordinada para perímetros críticos.', features: ['Detección RF', 'Radar 3D', 'Mitigación selectiva', 'Captura física'] },
      { icon: Award, title: 'Operaciones certificadas', description: 'Cumplimiento normativo y pilotos certificados por la UAEAC.', features: ['Pilotos RPAS', 'Permisos de vuelo', 'Seguros', 'Mantenimiento'] },
    ],
    capabilityKicker: 'Parámetros de misión',
    capabilityTitle: 'Capacidad técnica verificable.',
    capabilityIntro: 'Cada operación se diseña de acuerdo con el riesgo, el activo y el resultado esperado.',
    capabilities: [
      { metric: '500 m+', description: 'alcance operativo' },
      { metric: '4K / 8K', description: 'resolución de captura' },
      { metric: '24/7', description: 'capacidad de operación' },
      { metric: '100%', description: 'foco en cumplimiento' },
    ],
    complianceKicker: 'Operación responsable',
    complianceTitle: 'Cumplimiento antes de despegar.',
    complianceIntro: 'La planeación documental y la seguridad operacional forman parte de la solución, no son trámites posteriores.',
    compliance: ['Pilotos certificados por la UAEAC', 'Permisos de vuelo', 'Seguros especializados', 'Mantenimiento certificado'],
    casesKicker: 'Evidencia en campo',
    casesTitle: 'Casos UAS destacados.',
    casesIntro: 'Misiones diseñadas para reducir exposición, acortar tiempos de inspección y proteger activos críticos.',
    cases: [
      { title: 'Inspección de líneas de transmisión', location: 'Santander', description: 'Monitoreo preventivo de infraestructura eléctrica crítica.', results: ['200 km inspeccionados', '95% menos tiempo de inspección', '0 incidentes de seguridad'], image: '/media/project-city.webp', alt: 'Inspección técnica en altura realizada para infraestructura urbana' },
      { title: 'Protección de perímetro aéreo', location: 'Bucaramanga', description: 'Arquitectura de detección y respuesta para espacio aéreo crítico.', results: ['Cobertura de detección continua', '< 30 s de respuesta objetivo', 'Operación con trazabilidad'], image: '/media/project-wifi.jpg', alt: 'Técnico de Focus Ingeniería instalando infraestructura de monitoreo en altura' },
    ],
    allCases: 'Ver todos los casos UAS',
    ctaTitle: '¿Necesitas una operación aérea especializada?',
    ctaText: 'Cuéntanos el activo, el entorno y el resultado esperado. Nuestro equipo estructurará una misión técnica y operativamente viable.',
    call: 'Llamar ahora',
  },
  en: {
    heroTitle: 'Air operations and airspace control for critical missions',
    heroSubtitle: 'Inspection, monitoring and airspace protection through certified operations and precise awareness of the environment.',
    heroPrimary: 'Discuss an operation',
    heroSecondary: 'View UAS cases',
    servicesKicker: 'UAS / SkyGuard',
    servicesTitle: 'Visibility and response beyond the reach of the terrain.',
    servicesIntro: 'We combine aerial platforms, sensors, procedures and analysis to execute missions with precision, safety and traceability.',
    services: [
      { icon: Eye, title: 'Drone inspection', description: 'Critical infrastructure monitoring with precision and reduced personnel exposure.', features: ['Towers', 'Power lines', 'Bridges and viaducts', 'Thermography'] },
      { icon: Plane, title: 'Environmental monitoring', description: 'Territorial surveillance and natural resource monitoring.', features: ['Deforestation', 'Air quality', 'Water resources', 'Wildlife'] },
      { icon: Shield, title: 'Counter-drone solutions', description: 'Coordinated detection and response for critical perimeters.', features: ['RF detection', '3D radar', 'Selective mitigation', 'Physical capture'] },
      { icon: Award, title: 'Certified operations', description: 'Regulatory compliance and UAEAC-certified pilots.', features: ['RPAS pilots', 'Flight permits', 'Insurance', 'Maintenance'] },
    ],
    capabilityKicker: 'Mission parameters',
    capabilityTitle: 'Verifiable technical capability.',
    capabilityIntro: 'Every operation is designed around the risk, the asset and the expected outcome.',
    capabilities: [
      { metric: '500 m+', description: 'operational range' },
      { metric: '4K / 8K', description: 'capture resolution' },
      { metric: '24/7', description: 'operational capability' },
      { metric: '100%', description: 'compliance focus' },
    ],
    complianceKicker: 'Responsible operations',
    complianceTitle: 'Compliance before takeoff.',
    complianceIntro: 'Documentation and operational safety are part of the solution, not an afterthought.',
    compliance: ['UAEAC-certified pilots', 'Flight permits', 'Specialized insurance', 'Certified maintenance'],
    casesKicker: 'Evidence in the field',
    casesTitle: 'Featured UAS cases.',
    casesIntro: 'Missions designed to reduce exposure, shorten inspection times and protect critical assets.',
    cases: [
      { title: 'Transmission line inspection', location: 'Santander', description: 'Preventive monitoring of critical electrical infrastructure.', results: ['200 km inspected', '95% less inspection time', '0 safety incidents'], image: '/media/project-city.webp', alt: 'Technical inspection at height for urban infrastructure' },
      { title: 'Airspace perimeter protection', location: 'Bucaramanga', description: 'Detection and response architecture for critical airspace.', results: ['Continuous detection coverage', '< 30 s target response', 'Traceable operation'], image: '/media/project-wifi.jpg', alt: 'Focus Ingeniería technician installing monitoring infrastructure at height' },
    ],
    allCases: 'View all UAS cases',
    ctaTitle: 'Do you need a specialized air operation?',
    ctaText: 'Tell us about the asset, the environment and the expected outcome. Our team will structure a technically and operationally viable mission.',
    call: 'Call now',
  },
} as const;

export const UAS = () => {
  const { locale } = useSite();
  const t = content[locale];
  const route = (path: string) => locale === 'en' ? '/en' + path : path;

  return (
    <div className="min-h-screen bg-[#f6f6f2] pt-16 text-slate-950 dark:bg-[#080a09] dark:text-white">
      <VideoHero videoSrc="" posterSrc="/media/project-city.webp" title={t.heroTitle} subtitle={t.heroSubtitle}>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400">
            <a href={route('/contacto')} className="flex items-center" aria-label={t.heroPrimary}>{t.heroPrimary}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black">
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
            {t.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="group min-h-[350px] border-b border-r border-slate-300 bg-white p-7 transition-colors hover:bg-orange-50 dark:border-white/15 dark:bg-[#0d100f] dark:hover:bg-[#15110d] sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[.2em] text-slate-500">0{index + 1}</span>
                    <span className="grid h-12 w-12 place-items-center bg-orange-500 text-[#080a09]"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  </div>
                  <h3 className="mt-14 text-2xl font-semibold tracking-tight sm:text-3xl">{service.title}</h3>
                  <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-300">{service.description}</p>
                  <ul className="mt-8 grid gap-2 border-t border-slate-200 pt-5 text-sm dark:border-white/10 sm:grid-cols-2">
                    {service.features.map((feature) => <li key={feature} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-orange-500" />{feature}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-orange-500 py-16 text-[#080a09] lg:py-20">
        <Container>
          <div className="grid gap-6 border-b border-black/25 pb-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em]">{t.capabilityKicker}</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.capabilityTitle}</h2></div>
            <p className="max-w-xl leading-7 lg:justify-self-end">{t.capabilityIntro}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {t.capabilities.map((capability) => (
              <div key={capability.metric} className="border-b border-r border-black/20 py-8 pr-4 lg:py-10">
                <strong className="block text-4xl font-semibold tracking-[-.05em] sm:text-5xl">{capability.metric}</strong>
                <span className="mt-3 block text-sm font-medium uppercase tracking-[.08em]">{capability.description}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-400">{t.complianceKicker}</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.complianceTitle}</h2>
              <p className="mt-6 max-w-xl leading-7 text-slate-400">{t.complianceIntro}</p>
            </div>
            <ul className="border-t border-white/15">
              {t.compliance.map((item, index) => (
                <li key={item} className="flex items-center gap-4 border-b border-white/15 py-6">
                  <span className="font-mono text-xs text-orange-400">0{index + 1}</span>
                  <CheckCircle className="h-5 w-5 text-orange-500" aria-hidden="true" />
                  <span className="text-lg font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.casesKicker}</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.casesTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.casesIntro}</p>
          </div>
          <div className="mt-12 grid gap-px bg-slate-300 dark:bg-white/15 lg:grid-cols-2">
            {t.cases.map((case_) => (
              <article key={case_.title} className="group bg-white dark:bg-[#0d100f]">
                <div className="relative h-72 overflow-hidden bg-black sm:h-80">
                  <img src={case_.image} alt={case_.alt} className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0" />
                  <span className="absolute left-5 top-5 bg-orange-500 px-3 py-1 font-mono text-[10px] tracking-[.2em] text-black">UAS</span>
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
          <div className="mt-10"><Button size="lg" variant="outline" className="rounded-sm border-slate-950 dark:border-white"><a href={route('/proyectos') + '?filter=uas'}>{t.allCases}</a></Button></div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-24">
        <Container>
          <div className="grid gap-8 border-l-4 border-orange-500 pl-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:pl-10">
            <div><h2 className="max-w-3xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.ctaTitle}</h2><p className="mt-5 max-w-2xl leading-7 text-slate-300">{t.ctaText}</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400"><a href={route('/contacto')} className="flex items-center">{t.heroPrimary}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></a></Button>
              <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black"><a href="tel:+573209802552" className="flex items-center"><Phone className="mr-2 h-5 w-5" aria-hidden="true" />{t.call}</a></Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
