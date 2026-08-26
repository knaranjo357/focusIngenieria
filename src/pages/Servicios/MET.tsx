import { Wifi, Server, Lightbulb, TrafficCone as Traffic, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';
import { useSite } from '../../lib/site-context';

const solutions = [
  {
    id: 'connectivity',
    icon: Wifi,
    title: 'Zonas WiFi y backbone',
    titleEn: 'WiFi zones and backbone',
    description: 'Infraestructura de telecomunicaciones robusta para conectividad ciudadana',
    descriptionEn: 'Resilient telecommunications infrastructure for public connectivity',
    features: ['WiFi 6/6E', 'Fibra óptica', 'Redundancia', 'Gestión centralizada'],
    featuresEn: ['WiFi 6/6E', 'Fiber optics', 'Redundancy', 'Centralized management']
  },
  {
    id: 'it-infrastructure',
    icon: Server,
    title: 'Infraestructura TI',
    titleEn: 'IT infrastructure',
    description: 'Data centers y servidores para servicios digitales municipales',
    descriptionEn: 'Data centers and servers supporting digital public services',
    features: ['Virtualización', 'Backup automático', 'Monitoreo 24/7', 'Escalabilidad'],
    featuresEn: ['Virtualization', 'Automated backup', '24/7 monitoring', 'Scalability']
  },
  {
    id: 'smart-lighting',
    icon: Lightbulb,
    title: 'Alumbrado inteligente',
    titleEn: 'Smart lighting',
    description: 'LED eficiente con telegestión y sensores adaptativos',
    descriptionEn: 'Efficient LED infrastructure with remote management and adaptive sensors',
    features: ['LED alta eficiencia', 'Telegestión', 'Sensores movimiento', 'Ahorro 60%+'],
    featuresEn: ['High-efficiency LED', 'Remote management', 'Motion sensors', '60%+ savings']
  },
  {
    id: 'smart-traffic',
    icon: Traffic,
    title: 'Tráfico inteligente',
    titleEn: 'Smart traffic',
    description: 'Semáforos adaptativos y priorización para fluidez vial',
    descriptionEn: 'Adaptive traffic signals and priority systems that improve traffic flow',
    features: ['Semáforos LED', 'Detección vehicular', 'Priorización buses', 'Control central'],
    featuresEn: ['LED traffic signals', 'Vehicle detection', 'Transit priority', 'Central control']
  }
];

const impacts = [
  { metric: '99.9%', description: 'Disponibilidad garantizada', descriptionEn: 'Guaranteed availability' },
  { metric: '60%+', description: 'Ahorro energético', descriptionEn: 'Energy savings' },
  { metric: '30%+', description: 'Mejora de la fluidez vial', descriptionEn: 'Improvement in traffic flow' },
  { metric: '24/7', description: 'Monitoreo continuo', descriptionEn: 'Continuous monitoring' }
];

const cases = [
  {
    id: 'metropolitan-wifi',
    title: 'Zonas WiFi metropolitanas',
    titleEn: 'Metropolitan WiFi zones',
    location: 'Floridablanca, Santander',
    description: 'Red WiFi gratuita en 15 puntos estratégicos de la ciudad',
    descriptionEn: 'Free public WiFi across 15 strategic locations in the city',
    results: ['15 puntos de acceso', '10.000 usuarios/mes', '99,5% de disponibilidad'],
    resultsEn: ['15 access points', '10,000 users/month', '99.5% availability'],
    image: '/media/project-city.webp'
  },
  {
    id: 'public-lighting',
    title: 'Modernización alumbrado público',
    titleEn: 'Public lighting modernization',
    location: 'Girón, Santander',
    description: 'Reemplazo completo a LED con telegestión inteligente',
    descriptionEn: 'Full LED replacement with intelligent remote management',
    results: ['2.500 luminarias LED', '65% de ahorro energético', '100% con telegestión'],
    resultsEn: ['2,500 LED luminaires', '65% energy savings', '100% remote management'],
    image: '/media/project-wifi.jpg'
  }
];

const pageCopy = {
  es: {
    heroTitle: 'Conectividad y eficiencia para ciudades inteligentes',
    heroSubtitle: 'Infraestructura digital, alumbrado eficiente y movilidad inteligente para territorios conectados',
    cityCta: 'Hablemos de su ciudad', projectsCta: 'Ver casos MET', solutionsTitle: 'Soluciones MET',
    solutionsText: 'Tecnología que conecta, ilumina y moviliza ciudades con una arquitectura operativa coherente.',
    impactTitle: 'Impacto MET', impactText: 'Resultados medibles en conectividad, eficiencia y calidad de vida ciudadana.',
    benefitsTitle: 'Beneficios para su ciudad', benefits: ['Disponibilidad garantizada', 'Ahorro energético', 'Fluidez vial', 'Mejor servicio al ciudadano'],
    casesTitle: 'Casos MET destacados', casesText: 'Ciudades que han transformado su infraestructura digital y energética.',
    allCases: 'Ver todos los casos MET', ctaTitle: '¿Su ciudad está lista para operar de forma inteligente?',
    ctaText: 'Descubra cómo MET puede conectar, iluminar y movilizar su territorio hacia una operación más eficiente.', call: 'Llamar ahora',
  },
  en: {
    heroTitle: 'Connectivity and efficiency for smarter cities',
    heroSubtitle: 'Digital infrastructure, efficient lighting and intelligent mobility for connected territories',
    cityCta: 'Discuss your city', projectsCta: 'View MET projects', solutionsTitle: 'MET solutions',
    solutionsText: 'Technology that connects, illuminates and moves cities through one coherent operating architecture.',
    impactTitle: 'MET impact', impactText: 'Measurable outcomes in connectivity, efficiency and quality of urban life.',
    benefitsTitle: 'Benefits for your city', benefits: ['Guaranteed availability', 'Energy savings', 'Traffic flow', 'Better public services'],
    casesTitle: 'Featured MET projects', casesText: 'Cities that have transformed their digital and energy infrastructure.',
    allCases: 'View all MET projects', ctaTitle: 'Is your city ready to operate intelligently?',
    ctaText: 'Discover how MET can connect, illuminate and move your territory toward more efficient operations.', call: 'Call now',
  },
} as const;

export const MET = () => {
  const { locale } = useSite();
  const isSpanish = locale === 'es';
  const copy = pageCopy[locale];

  return (
    <div className="min-h-screen bg-[#f4f4f1] pt-16 dark:bg-[#050505]">
      {/* Video Hero */}
      <VideoHero
        videoSrc=""
        posterSrc="/media/project-city.webp"
        title={copy.heroTitle}
        subtitle={copy.heroSubtitle}
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="rounded-sm bg-orange-500 text-black hover:bg-orange-400" asChild>
            <Link to="/contacto" className="flex items-center" aria-label={copy.cityCta}>
              {copy.cityCta}
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white text-white hover:bg-white hover:text-black" asChild>
            <Link to="/proyectos" aria-label={copy.projectsCta}>{copy.projectsCta}</Link>
          </Button>
        </div>
      </VideoHero>

      {/* Solutions Grid */}
      <section className="border-b border-black/10 bg-white py-20 dark:border-white/10 dark:bg-[#090909]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.solutionsTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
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

      {/* Impact Metrics */}
      <section className="border-b border-orange-500/40 bg-[#111] py-20">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {copy.impactTitle}
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              {copy.impactText}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((impact) => (
              <div key={impact.metric} className="border-l border-white/10 text-center text-white first:border-l-0">
                <div className="text-4xl lg:text-5xl font-bold mb-2 text-orange-400">{impact.metric}</div>
                <p className="text-white/80">{isSpanish ? impact.description : impact.descriptionEn}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="border-b border-black/10 bg-[#edede8] py-20 dark:border-white/10 dark:bg-[#0d0d0d]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              {copy.benefitsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.benefits.map((benefit, index) => (
              <div key={index} className="border-t border-black/15 pt-6 text-center dark:border-white/15">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-sm bg-orange-500">
                  <CheckCircle className="h-8 w-8 text-black" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{benefit}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cases */}
      <section className="border-b border-black/10 bg-white py-20 dark:border-white/10 dark:bg-[#090909]">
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
                    <Badge className="rounded-sm bg-orange-500 text-black">MET</Badge>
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
              <Link to="/proyectos?filter=met" aria-label={copy.allCases}>{copy.allCases}</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-[#edede8] py-20 dark:bg-[#0d0d0d]">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              {copy.ctaTitle}
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              {copy.ctaText}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-sm bg-orange-500 text-black hover:bg-orange-400" asChild>
                <Link to="/contacto" className="flex items-center" aria-label={copy.cityCta}>
                  {copy.cityCta}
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
