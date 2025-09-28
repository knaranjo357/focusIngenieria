import React from 'react';
import { Brain, Code, Cloud, Shield, BarChart3, CheckCircle, ArrowRight, Phone, Calendar } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

const solutions = [
  {
    icon: Code,
    title: 'Desarrollo de software',
    description: 'Aplicaciones web, móviles y dashboards a medida para operaciones específicas',
    features: ['React/Angular', 'Apps móviles', 'APIs REST', 'Dashboards BI']
  },
  {
    icon: Cloud,
    title: 'Soluciones cloud',
    description: 'Arquitectura, DevOps y observabilidad para infraestructuras escalables',
    features: ['AWS/Azure', 'DevOps/CI-CD', 'Microservicios', 'Monitoreo 24/7']
  },
  {
    icon: Shield,
    title: 'Ciberseguridad',
    description: 'Protección endpoints, hardening y SOC para entornos críticos',
    features: ['SOC 24/7', 'Pentesting', 'Hardening', 'Compliance']
  },
  {
    icon: BarChart3,
    title: 'Analítica/IA',
    description: 'Videoanalítica, forecasting y detección de anomalías con machine learning',
    features: ['Computer Vision', 'ML/AI', 'Forecasting', 'Anomaly Detection']
  }
];

const architecture = [
  { step: 'Fuentes de datos', description: 'Sensores, cámaras, APIs, bases de datos' },
  { step: 'ETL/Stream', description: 'Procesamiento en tiempo real y batch' },
  { step: 'Modelos', description: 'Machine Learning y algoritmos predictivos' },
  { step: 'Visualización', description: 'Dashboards y alertas automáticas' }
];

const results = [
  { metric: '80%+', description: 'Reducción tiempo procesamiento' },
  { metric: '99.9%', description: 'Disponibilidad aplicaciones' },
  { metric: '24/7', description: 'Monitoreo ciberseguridad' },
  { metric: '< 1s', description: 'Tiempo respuesta APIs' }
];

const cases = [
  {
    title: 'Plataforma de videoanalítica',
    location: 'Bucaramanga, Santander',
    description: 'IA para detección automática de incidentes en tiempo real',
    results: ['95% precisión detección', '< 30s tiempo alerta', '200+ cámaras integradas'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Dashboard operativo unificado',
    location: 'Piedecuesta, Santander',
    description: 'Centro de control con integración multi-sistema y BI',
    results: ['5 sistemas integrados', '50+ KPIs tiempo real', '99.9% uptime'],
    image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const SIAC = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>SIAC – Transformación digital e IA | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Software a medida, soluciones cloud, ciberseguridad y analítica/IA. Transformación digital segura y ágil para operaciones inteligentes." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4"
        posterSrc="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Transformación digital, segura y ágil"
        subtitle="Software inteligente, cloud escalable y ciberseguridad avanzada para operaciones del futuro"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-purple-400 text-slate-900 hover:bg-purple-300">
            <a href="/contacto" className="flex items-center">
              Agendar demo
              <Calendar className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver casos SIAC</a>
          </Button>
        </div>
      </VideoHero>

      {/* Solutions Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Soluciones SIAC
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Tecnología de vanguardia para digitalizar, proteger y optimizar operaciones críticas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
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
                          <div className="h-2 w-2 bg-purple-500 rounded-full mr-2"></div>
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

      {/* Architecture */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Arquitectura de Referencia
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Flujo de datos inteligente desde la captura hasta la acción automatizada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {architecture.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  {index < architecture.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{step.step}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Results */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-700 dark:to-pink-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Resultados SIAC
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Impacto medible en eficiencia, seguridad y capacidad de respuesta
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
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Casos SIAC Destacados
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Transformaciones digitales que han revolucionado operaciones críticas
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
                    <Badge className="bg-purple-400 text-slate-900">SIAC</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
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
              <a href="/proyectos?filter=siac">Ver todos los casos SIAC</a>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              ¿Listo para la transformación digital?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Agenda una demo personalizada y descubre cómo SIAC puede digitalizar y optimizar tus operaciones.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-purple-400 text-slate-900 hover:bg-purple-300">
                <a href="/contacto" className="flex items-center">
                  Agendar demo gratuita
                  <Calendar className="ml-2 h-5 w-5" />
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