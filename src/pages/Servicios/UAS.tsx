import React from 'react';
import { Plane, Eye, Shield, Award, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { VideoHero } from '../../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Container } from '../../components/layout/Container';

const services = [
  {
    icon: Eye,
    title: 'Inspección con drones',
    description: 'Monitoreo de infraestructura crítica con precisión y seguridad',
    features: ['Inspección torres', 'Líneas eléctricas', 'Puentes/viaductos', 'Termografía']
  },
  {
    icon: Plane,
    title: 'Monitoreo ambiental',
    description: 'Vigilancia territorial y seguimiento de recursos naturales',
    features: ['Deforestación', 'Calidad del aire', 'Recursos hídricos', 'Fauna silvestre']
  },
  {
    icon: Shield,
    title: 'Soluciones antidrones',
    description: 'Detección y neutralización para perímetros críticos',
    features: ['Detección RF', 'Radar 3D', 'Jamming selectivo', 'Captura física']
  },
  {
    icon: Award,
    title: 'Operaciones certificadas',
    description: 'Cumplimiento normativo y pilotos certificados UAEAC',
    features: ['Pilotos RPAS', 'Permisos vuelo', 'Seguros', 'Mantenimiento']
  }
];

const capabilities = [
  { metric: '500m+', description: 'Alcance operativo' },
  { metric: '4K/8K', description: 'Resolución cámaras' },
  { metric: '24/7', description: 'Operación continua' },
  { metric: '100%', description: 'Cumplimiento normativo' }
];

const cases = [
  {
    title: 'Inspección líneas de transmisión',
    location: 'Santander',
    description: 'Monitoreo preventivo de infraestructura eléctrica crítica',
    results: ['200km inspeccionados', '95% reducción tiempo', '0 incidentes seguridad'],
    image: 'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: 'Perímetro antidrones aeropuerto',
    location: 'Bucaramanga',
    description: 'Sistema de detección y neutralización para espacio aéreo crítico',
    results: ['100% detección', '< 30s tiempo respuesta', '0 falsas alarmas'],
    image: 'https://images.pexels.com/photos/1434580/pexels-photo-1434580.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const UAS = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>UAS – Operaciones aéreas y antidrones | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Drones para inspección, monitoreo ambiental y soluciones antidrones. Operaciones aéreas certificadas para misiones críticas." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
        posterSrc="https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Operaciones aéreas y control del espacio para misiones críticas"
        subtitle="Drones especializados, soluciones antidrones y operaciones certificadas para infraestructuras críticas"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-orange-400 text-slate-900 hover:bg-orange-300">
            <a href="/contacto" className="flex items-center">
              Consultar operación
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver casos UAS</a>
          </Button>
        </div>
      </VideoHero>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Servicios UAS
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Tecnología aérea avanzada para inspección, monitoreo y protección de infraestructuras críticas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-orange-400 to-red-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                          {service.title}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                          <div className="h-2 w-2 bg-orange-500 rounded-full mr-2"></div>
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

      {/* Capabilities */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-700 dark:to-red-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Capacidades UAS
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Tecnología de vanguardia y operaciones certificadas para máxima efectividad
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl lg:text-5xl font-bold mb-2">{capability.metric}</div>
                <p className="text-white/90">{capability.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Cumplimiento Normativo
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Operaciones certificadas bajo los más altos estándares de seguridad
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Pilotos certificados UAEAC',
              'Permisos de vuelo',
              'Seguros especializados',
              'Mantenimiento certificado'
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item}</h3>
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
              Casos UAS Destacados
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Operaciones aéreas que han transformado la inspección y seguridad de infraestructuras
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
                    <Badge className="bg-orange-400 text-slate-900">UAS</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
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
              <a href="/proyectos?filter=uas">Ver todos los casos UAS</a>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              ¿Necesitas operaciones aéreas especializadas?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Consulta con nuestros especialistas UAS y descubre cómo podemos optimizar tus operaciones críticas.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-orange-400 text-slate-900 hover:bg-orange-300">
                <a href="/contacto" className="flex items-center">
                  Consultar operación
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