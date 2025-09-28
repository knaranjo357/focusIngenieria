import React from 'react';
import { Wifi, Server, Lightbulb, TrafficCone as Traffic, AlertTriangle, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

const solutions = [
  {
    icon: Wifi,
    title: 'Zonas WiFi y backbone',
    description: 'Infraestructura de telecomunicaciones robusta para conectividad ciudadana',
    features: ['WiFi 6/6E', 'Fibra óptica', 'Redundancia', 'Gestión centralizada']
  },
  {
    icon: Server,
    title: 'Infraestructura TI',
    description: 'Data centers y servidores para servicios digitales municipales',
    features: ['Virtualización', 'Backup automático', 'Monitoreo 24/7', 'Escalabilidad']
  },
  {
    icon: Lightbulb,
    title: 'Alumbrado inteligente',
    description: 'LED eficiente con telegestión y sensores adaptativos',
    features: ['LED alta eficiencia', 'Telegestión', 'Sensores movimiento', 'Ahorro 60%+']
  },
  {
    icon: Traffic,
    title: 'Tráfico inteligente',
    description: 'Semáforos adaptativos y priorización para fluidez vial',
    features: ['Semáforos LED', 'Detección vehicular', 'Priorización buses', 'Control central']
  }
];

const impacts = [
  { metric: '99.9%', description: 'Uptime garantizado' },
  { metric: '60%+', description: 'Ahorro energético' },
  { metric: '30%+', description: 'Mejora fluidez vial' },
  { metric: '24/7', description: 'Monitoreo continuo' }
];

const cases = [
  {
    title: 'Zonas WiFi metropolitanas',
    location: 'Floridablanca, Santander',
    description: 'Red WiFi gratuita en 15 puntos estratégicos de la ciudad',
    results: ['15 puntos de acceso', '10,000 usuarios/mes', '99.5% disponibilidad'],
    image: 'https://images.pexels.com/photos/5077046/pexels-photo-5077046.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Modernización alumbrado público',
    location: 'Girón, Santander',
    description: 'Reemplazo completo a LED con telegestión inteligente',
    results: ['2,500 luminarias LED', '65% ahorro energético', 'Telegestión 100%'],
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const MET = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>MET – Conectividad y ciudades inteligentes | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Zonas WiFi, infraestructura TI, alumbrado LED inteligente y tráfico adaptativo. Conectividad y eficiencia para ciudades inteligentes." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
        posterSrc="https://images.pexels.com/photos/5077046/pexels-photo-5077046.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Conectividad y eficiencia para ciudades inteligentes"
        subtitle="Infraestructura digital, alumbrado eficiente y movilidad inteligente para territorios conectados"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-green-400 text-slate-900 hover:bg-green-300">
            <a href="/contacto" className="flex items-center">
              Hablemos de tu ciudad
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver casos MET</a>
          </Button>
        </div>
      </VideoHero>

      {/* Solutions Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Soluciones MET
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Tecnología que conecta, ilumina y moviliza ciudades hacia el futuro digital
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-green-400 to-cyan-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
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
                          <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-cyan-600 dark:from-green-700 dark:to-cyan-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Impacto MET
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Resultados medibles en conectividad, eficiencia y calidad de vida ciudadana
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impacts.map((impact, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl lg:text-5xl font-bold mb-2">{impact.metric}</div>
                <p className="text-white/90">{impact.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Beneficios para tu Ciudad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Uptime garantizado',
              'Ahorro energético',
              'Fluidez vial',
              'Mejor servicio al ciudadano'
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{benefit}</h3>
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
              Casos MET Destacados
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Ciudades que han transformado su infraestructura digital y energética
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
                    <Badge className="bg-green-400 text-slate-900">MET</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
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
              <a href="/proyectos?filter=met">Ver todos los casos MET</a>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              ¿Tu ciudad está lista para ser inteligente?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Descubre cómo MET puede conectar, iluminar y movilizar tu territorio hacia el futuro digital.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-green-400 text-slate-900 hover:bg-green-300">
                <a href="/contacto" className="flex items-center">
                  Hablemos de tu ciudad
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