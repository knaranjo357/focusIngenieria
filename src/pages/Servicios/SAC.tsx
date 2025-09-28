import React from 'react';
import { Shield, Eye, Radio, Lock, Phone, CheckCircle, ArrowRight } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

const solutions = [
  {
    icon: Eye,
    title: 'Videovigilancia urbana',
    description: 'CCTV, PTZ, analítica en borde con IA para detección automática de incidentes',
    features: ['Cámaras 4K/8K', 'Analítica en tiempo real', 'Visión nocturna', 'Detección facial']
  },
  {
    icon: Shield,
    title: 'Centros de control',
    description: 'Salas audiovisuales y centros de comando integrados para operación 24/7',
    features: ['Video walls', 'Consolas ergonómicas', 'Redundancia', 'Integración CAD']
  },
  {
    icon: Radio,
    title: 'Alarmas comunitarias',
    description: 'Sistemas de alerta temprana y perifoneo para comunicación masiva',
    features: ['Botones de pánico', 'Perifoneo IP', 'Alertas SMS', 'Geolocalización']
  },
  {
    icon: Lock,
    title: 'Control de accesos',
    description: 'Gestión biométrica y detección de incendios para instalaciones críticas',
    features: ['Biometría facial', 'Tarjetas RFID', 'Detección humo', 'Evacuación automática']
  }
];

const process = [
  { step: '01', title: 'Levantamiento', description: 'Análisis de riesgos y mapeo de vulnerabilidades' },
  { step: '02', title: 'Diseño', description: 'Arquitectura técnica y selección de equipos' },
  { step: '03', title: 'Suministro', description: 'Procura de equipos certificados y homologados' },
  { step: '04', title: 'Instalación', description: 'Despliegue con estándares de calidad' },
  { step: '05', title: 'Pruebas', description: 'Validación funcional y stress testing' },
  { step: '06', title: 'Capacitación', description: 'Entrenamiento operativo y técnico' },
  { step: '07', title: 'Operación', description: 'Soporte continuo y mantenimiento preventivo' }
];

const results = [
  { metric: '40%', description: 'Reducción promedio de incidentes' },
  { metric: '< 5 min', description: 'Tiempo de respuesta garantizado' },
  { metric: '99.5%', description: 'Disponibilidad del sistema' },
  { metric: '24/7', description: 'Monitoreo continuo' }
];

const cases = [
  {
    title: 'Red metropolitana de videovigilancia',
    location: 'Bucaramanga, Santander',
    description: 'Sistema integrado con 150+ cámaras y centro de control unificado',
    results: ['40% reducción delitos', '200+ operadores capacitados', '15 entidades integradas'],
    image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Centro de comando y control',
    location: 'Piedecuesta, Santander',
    description: 'Integración de seguridad, emergencias y servicios públicos',
    results: ['3 dependencias unificadas', '50% mejora coordinación', 'Dashboard tiempo real'],
    image: 'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const SAC = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>SAC – Seguridad integral y centros de control | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Videovigilancia urbana, centros de control 24/7, alarmas comunitarias y control de accesos. Seguridad integral que garantiza continuidad operativa." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
        posterSrc="https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Seguridad integral que garantiza continuidad"
        subtitle="Disuasión, detección, respuesta coordinada y evidencia de calidad para territorios más seguros"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-cyan-400 text-slate-900 hover:bg-cyan-300">
            <a href="/contacto" className="flex items-center">
              Solicitar diagnóstico
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver casos SAC</a>
          </Button>
        </div>
      </VideoHero>

      {/* What We Solve */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Qué Resolvemos
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Transformamos la seguridad reactiva en seguridad predictiva y coordinada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Disuasión', 'Detección', 'Respuesta coordinada', 'Evidencia de calidad'].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{item}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Nuestras Soluciones SAC
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Tecnología de punta integrada para máxima efectividad operativa
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-400 to-green-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {solution.title}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {solution.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {solution.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                          <div className="h-2 w-2 bg-cyan-500 rounded-full mr-2"></div>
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
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Cómo Trabajamos
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Metodología probada para garantizar el éxito de cada implementación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {process.slice(0, 4).map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {process.slice(4).map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Results */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-green-600 dark:from-cyan-700 dark:to-green-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Resultados Típicos
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Impacto medible en la seguridad y operación de nuestros clientes
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {results.map((result, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl lg:text-5xl font-bold mb-2">{result.metric}</div>
                <p className="text-white/90">{result.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cases */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Casos SAC Destacados
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Proyectos que han transformado la seguridad de ciudades y organizaciones
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {cases.map((case_, index) => (
              <Card key={index} className="group cursor-pointer overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={case_.image}
                    alt={case_.title}
                    className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-cyan-400 text-slate-900">SAC</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {case_.title}
                  </CardTitle>
                  <CardDescription className="text-slate-500 dark:text-slate-400">
                    {case_.location}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">{case_.description}</p>
                  <div className="space-y-2">
                    {case_.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center text-sm text-green-700 dark:text-green-400">
                        <CheckCircle className="h-3 w-3 mr-2" />
                        {result}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg">
              <a href="/proyectos?filter=sac">Ver todos los casos SAC</a>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              ¿Listo para elevar la seguridad de tu territorio?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Obtén un diagnóstico personalizado sin costo y descubre cómo SAC puede transformar tu operación de seguridad.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">
                <a href="/contacto" className="flex items-center">
                  Solicitar diagnóstico gratuito
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline">
                <a href="tel:+573209802552" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Llamar ahora
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};