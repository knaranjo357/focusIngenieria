import { Shield, Eye, Radio, Lock, Phone, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';
import { useSite } from '../../lib/site-context';

const solutions = [
  {
    id: 'urban-surveillance',
    icon: Eye,
    title: 'Videovigilancia urbana',
    titleEn: 'City surveillance',
    description: 'CCTV, PTZ, analítica en borde con IA para detección automática de incidentes',
    descriptionEn: 'CCTV, PTZ and AI edge analytics for automatic incident detection',
    features: ['Cámaras 4K/8K', 'Analítica en tiempo real', 'Visión nocturna', 'Detección facial'],
    featuresEn: ['4K/8K cameras', 'Real-time analytics', 'Night vision', 'Facial detection']
  },
  {
    id: 'control-centers',
    icon: Shield,
    title: 'Centros de control',
    titleEn: 'Control centers',
    description: 'Salas audiovisuales y centros de comando integrados para operación 24/7',
    descriptionEn: 'Integrated command centers and audiovisual rooms for continuous operations',
    features: ['Video walls', 'Consolas ergonómicas', 'Redundancia', 'Integración CAD'],
    featuresEn: ['Video walls', 'Ergonomic consoles', 'Redundancy', 'CAD integration']
  },
  {
    id: 'community-alerts',
    icon: Radio,
    title: 'Alarmas comunitarias',
    titleEn: 'Community alert systems',
    description: 'Sistemas de alerta temprana y perifoneo para comunicación masiva',
    descriptionEn: 'Early-warning and IP public-address systems for mass communication',
    features: ['Botones de pánico', 'Perifoneo IP', 'Alertas SMS', 'Geolocalización'],
    featuresEn: ['Panic buttons', 'IP public address', 'SMS alerts', 'Geolocation']
  },
  {
    id: 'access-control',
    icon: Lock,
    title: 'Control de accesos',
    titleEn: 'Access control',
    description: 'Gestión biométrica y detección de incendios para instalaciones críticas',
    descriptionEn: 'Biometric access management and fire detection for critical facilities',
    features: ['Biometría facial', 'Tarjetas RFID', 'Detección humo', 'Evacuación automática'],
    featuresEn: ['Facial biometrics', 'RFID credentials', 'Smoke detection', 'Automated evacuation']
  }
];

const process = [
  { step: '01', title: 'Levantamiento', titleEn: 'Site assessment', description: 'Análisis de riesgos y mapeo de vulnerabilidades', descriptionEn: 'Risk analysis and vulnerability mapping' },
  { step: '02', title: 'Diseño', titleEn: 'Design', description: 'Arquitectura técnica y selección de equipos', descriptionEn: 'Technical architecture and equipment selection' },
  { step: '03', title: 'Suministro', titleEn: 'Sourcing', description: 'Procura de equipos certificados y homologados', descriptionEn: 'Procurement of certified and approved equipment' },
  { step: '04', title: 'Instalación', titleEn: 'Installation', description: 'Despliegue con estándares de calidad', descriptionEn: 'Deployment under rigorous quality standards' },
  { step: '05', title: 'Pruebas', titleEn: 'Testing', description: 'Validación funcional y stress testing', descriptionEn: 'Functional validation and stress testing' },
  { step: '06', title: 'Capacitación', titleEn: 'Training', description: 'Entrenamiento operativo y técnico', descriptionEn: 'Operational and technical training' },
  { step: '07', title: 'Operación', titleEn: 'Operations', description: 'Soporte continuo y mantenimiento preventivo', descriptionEn: 'Continuous support and preventive maintenance' }
];

const results = [
  { metric: '40%', description: 'Reducción promedio de incidentes', descriptionEn: 'Average reduction in incidents' },
  { metric: '< 5 min', description: 'Tiempo de respuesta garantizado', descriptionEn: 'Guaranteed response time' },
  { metric: '99.5%', description: 'Disponibilidad del sistema', descriptionEn: 'System availability' },
  { metric: '24/7', description: 'Monitoreo continuo', descriptionEn: 'Continuous monitoring' }
];

const cases = [
  {
    id: 'metropolitan-surveillance',
    title: 'Red metropolitana de videovigilancia',
    titleEn: 'Metropolitan surveillance network',
    location: 'Bucaramanga, Santander',
    description: 'Sistema integrado con 150+ cámaras y centro de control unificado',
    descriptionEn: 'Integrated system with 150+ cameras and a unified control center',
    results: ['40% reducción delitos', '200+ operadores capacitados', '15 entidades integradas'],
    resultsEn: ['40% reduction in crime', '200+ trained operators', '15 integrated agencies'],
    image: '/media/project-cameras.webp'
  },
  {
    id: 'command-center',
    title: 'Centro de comando y control',
    titleEn: 'Command and control center',
    location: 'Piedecuesta, Santander',
    description: 'Integración de seguridad, emergencias y servicios públicos',
    descriptionEn: 'Integrated public safety, emergency and public-service operations',
    results: ['3 dependencias unificadas', '50% mejora coordinación', 'Dashboard tiempo real'],
    resultsEn: ['3 unified departments', '50% improvement in coordination', 'Real-time dashboard'],
    image: '/media/project-security.webp'
  }
];

const pageCopy = {
  es: {
    heroTitle: 'Seguridad integral que garantiza continuidad',
    heroSubtitle: 'Disuasión, detección, respuesta coordinada y evidencia de calidad para territorios más seguros',
    diagnosis: 'Solicitar diagnóstico', casesCta: 'Ver casos SAC', solveTitle: 'Qué resolvemos',
    solveText: 'Transformamos la seguridad reactiva en seguridad predictiva y coordinada',
    outcomes: ['Disuasión', 'Detección', 'Respuesta coordinada', 'Evidencia de calidad'],
    solutionsTitle: 'Soluciones SAC', solutionsText: 'Tecnología de alto desempeño integrada para una operación más efectiva.',
    processTitle: 'Cómo trabajamos', processText: 'Una metodología probada para reducir riesgos y asegurar cada implementación.',
    resultsTitle: 'Resultados típicos', resultsText: 'Impacto medible en la seguridad y operación de nuestros clientes.',
    casesTitle: 'Casos SAC destacados', casesText: 'Proyectos que han transformado la seguridad de ciudades y organizaciones.',
    allCases: 'Ver todos los casos SAC', ctaTitle: '¿Listo para elevar la seguridad de su territorio?',
    ctaText: 'Obtenga un diagnóstico personalizado y descubra cómo SAC puede transformar su operación de seguridad.',
    freeDiagnosis: 'Solicitar diagnóstico', call: 'Llamar ahora',
  },
  en: {
    heroTitle: 'Integrated security that keeps operations running',
    heroSubtitle: 'Deterrence, detection, coordinated response and reliable evidence for safer territories',
    diagnosis: 'Request an assessment', casesCta: 'View SAC projects', solveTitle: 'What we solve',
    solveText: 'We turn reactive security into predictive, coordinated operations.',
    outcomes: ['Deterrence', 'Detection', 'Coordinated response', 'Reliable evidence'],
    solutionsTitle: 'SAC solutions', solutionsText: 'High-performance technology integrated for more effective operations.',
    processTitle: 'How we work', processText: 'A proven method to reduce risk and secure every implementation.',
    resultsTitle: 'Typical outcomes', resultsText: 'Measurable impact across our clients’ security operations.',
    casesTitle: 'Featured SAC projects', casesText: 'Projects that have transformed security for cities and organizations.',
    allCases: 'View all SAC projects', ctaTitle: 'Ready to strengthen security across your territory?',
    ctaText: 'Request a tailored assessment and discover how SAC can transform your security operation.',
    freeDiagnosis: 'Request an assessment', call: 'Call now',
  },
} as const;

export const SAC = () => {
  const { locale } = useSite();
  const isSpanish = locale === 'es';
  const copy = pageCopy[locale];

  return (
    <div className="min-h-screen bg-[#f4f4f1] pt-16 dark:bg-[#050505]">
      {/* Video Hero */}
      <VideoHero
        videoSrc=""
        posterSrc="/media/project-cameras.webp"
        title={copy.heroTitle}
        subtitle={copy.heroSubtitle}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="rounded-sm bg-orange-500 text-black hover:bg-orange-400" asChild>
            <Link to="/contacto" className="flex items-center" aria-label={copy.diagnosis}>
              {copy.diagnosis}
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white text-white hover:bg-white hover:text-black" asChild>
            <Link to="/proyectos" aria-label={copy.casesCta}>{copy.casesCta}</Link>
          </Button>
        </div>
      </VideoHero>

      {/* What We Solve */}
      <section className="border-b border-black/10 bg-white py-20 dark:border-white/10 dark:bg-[#090909]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.solveTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              {copy.solveText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.outcomes.map((item, index) => (
              <div key={index} className="border-t border-black/15 pt-6 text-center dark:border-white/15">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-sm bg-orange-500">
                  <CheckCircle className="h-8 w-8 text-black" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{item}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions Grid */}
      <section className="border-b border-black/10 bg-[#edede8] py-20 dark:border-white/10 dark:bg-[#0d0d0d]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.solutionsTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {copy.solutionsText}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              return (
                <Card key={solution.id} className="group rounded-sm border-black/10 bg-white shadow-none transition-colors duration-300 hover:border-orange-500 dark:border-white/10 dark:bg-[#111] dark:hover:border-orange-500">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="rounded-sm bg-orange-500 p-3 transition-transform duration-300 group-hover:-translate-y-1">
                        <Icon className="h-6 w-6 text-black" aria-hidden="true" />
                      </div>
                      <div>
                        <CardTitle className="text-xl transition-colors group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          {isSpanish ? solution.title : solution.titleEn}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {isSpanish ? solution.description : solution.descriptionEn}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {(isSpanish ? solution.features : solution.featuresEn).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                          <div className="mr-2 h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <section className="border-b border-black/10 bg-white py-20 dark:border-white/10 dark:bg-[#090909]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.processTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {copy.processText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {process.slice(0, 4).map((step) => (
              <div key={step.step} className="border-t border-black/15 pt-6 text-center dark:border-white/15">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-sm border border-orange-500 bg-transparent">
                  <span className="text-lg font-bold text-orange-600 dark:text-orange-400">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{isSpanish ? step.title : step.titleEn}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{isSpanish ? step.description : step.descriptionEn}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {process.slice(4).map((step) => (
              <div key={step.step} className="border-t border-black/15 pt-6 text-center dark:border-white/15">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-sm border border-orange-500 bg-transparent">
                  <span className="text-lg font-bold text-orange-600 dark:text-orange-400">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{isSpanish ? step.title : step.titleEn}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{isSpanish ? step.description : step.descriptionEn}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Results */}
      <section className="border-b border-orange-500/40 bg-[#111] py-20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {copy.resultsTitle}
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              {copy.resultsText}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {results.map((result) => (
              <div key={result.metric} className="border-l border-white/10 text-center text-white first:border-l-0">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-orange-400">{result.metric}</div>
                <p className="text-white/80">{isSpanish ? result.description : result.descriptionEn}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cases */}
      <section className="border-b border-black/10 bg-[#edede8] py-20 dark:border-white/10 dark:bg-[#0d0d0d]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.casesTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {copy.casesText}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {cases.map((case_) => (
              <Card key={case_.id} className="group overflow-hidden rounded-sm border-black/10 bg-white shadow-none transition-colors duration-300 hover:border-orange-500 dark:border-white/10 dark:bg-[#111] dark:hover:border-orange-500">
                <div className="relative overflow-hidden">
                  <img
                    src={case_.image}
                    alt={isSpanish ? case_.title : case_.titleEn}
                    className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="rounded-sm bg-orange-500 text-black">SAC</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl transition-colors group-hover:text-orange-600 dark:group-hover:text-orange-400">
                    {isSpanish ? case_.title : case_.titleEn}
                  </CardTitle>
                  <CardDescription className="text-slate-500 dark:text-slate-400">
                    {case_.location}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">{isSpanish ? case_.description : case_.descriptionEn}</p>
                  <div className="space-y-2">
                    {(isSpanish ? case_.results : case_.resultsEn).map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle className="h-3 w-3 mr-2 text-orange-500" aria-hidden="true" />
                        {result}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="rounded-sm" asChild>
              <Link to="/proyectos?filter=sac" aria-label={copy.allCases}>{copy.allCases}</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 dark:bg-[#090909]">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              {copy.ctaTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              {copy.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-sm" asChild>
                <Link to="/contacto" className="flex items-center" aria-label={copy.freeDiagnosis}>
                  {copy.freeDiagnosis}
                  <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-sm" asChild>
                <a href="tel:+573209802552" className="flex items-center" aria-label={copy.call}>
                  <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                  {copy.call}
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
