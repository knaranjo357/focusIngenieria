import React from 'react';
import { Shield, Target, Eye, Users, Award, MapPin, Phone, Mail, CheckCircle, ArrowRight, Star } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Container } from '../components/layout/Container';
import { useCounter } from '../hooks/useCounter';

const values = [
  {
    icon: Shield,
    title: 'Seguridad',
    description: 'Priorizamos la protección de personas, datos e infraestructuras en cada proyecto que ejecutamos.'
  },
  {
    icon: Award,
    title: 'Excelencia',
    description: 'Buscamos la perfección técnica y operativa, superando expectativas con estándares de clase mundial.'
  },
  {
    icon: Eye,
    title: 'Transparencia',
    description: 'Comunicación clara, procesos abiertos y rendición de cuentas en cada etapa del proyecto.'
  },
  {
    icon: Users,
    title: 'Servicio',
    description: 'Compromiso total con el éxito de nuestros clientes, antes, durante y después de cada implementación.'
  }
];

const team = [
  {
    name: 'Carlos Mendoza',
    role: 'CEO & Fundador',
    description: 'Ingeniero con 20+ años liderando proyectos de integración tecnológica',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Ana Rodríguez',
    role: 'Directora Técnica',
    description: 'Especialista en arquitecturas de seguridad y sistemas críticos',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Miguel Torres',
    role: 'Director de Operaciones',
    description: 'Experto en gestión de proyectos complejos y equipos multidisciplinarios',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Laura Vásquez',
    role: 'Directora de Innovación',
    description: 'Líder en transformación digital e implementación de soluciones IA',
    image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const certifications = [
  'ISO 9001:2015 - Gestión de Calidad',
  'ISO 27001:2013 - Seguridad de la Información',
  'SG-SST - Sistema de Gestión de Seguridad y Salud en el Trabajo',
  'Certificación UAEAC para operaciones UAS',
  'Registro Nacional de Proveedores',
  'Cumplimiento GDPR y Ley 1581 de 2012'
];

const testimonials = [
  {
    name: 'María González',
    role: 'Secretaria de Seguridad',
    organization: 'Alcaldía de Bucaramanga',
    content: 'Focus Ingeniería transformó completamente nuestra capacidad de respuesta. La reducción del 40% en incidentes habla por sí sola.',
    rating: 5
  },
  {
    name: 'Roberto Silva',
    role: 'Gerente de Infraestructura',
    organization: 'EPM Telecomunicaciones',
    content: 'La calidad técnica y el soporte continuo de Focus superaron nuestras expectativas. Un aliado estratégico confiable.',
    rating: 5
  },
  {
    name: 'Carmen Ruiz',
    role: 'Directora TI',
    organization: 'Universidad Pontificia Bolivariana',
    content: 'Su enfoque integral y capacidad de integración nos permitió modernizar toda nuestra infraestructura tecnológica.',
    rating: 5
  }
];

const StatCard: React.FC<{ number: number; label: string; suffix: string }> = ({ number, label, suffix }) => {
  const count = useCounter(number, 2000, true);
  
  return (
    <div className="text-center">
      <div className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-2">
        <span className="bg-gradient-to-r from-cyan-500 to-green-500 bg-clip-text text-transparent">
          {count}
        </span>
        <span className="text-cyan-500">{suffix}</span>
      </div>
      <p className="text-slate-600 dark:text-slate-400 font-medium">{label}</p>
    </div>
  );
};

export const Nosotros = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>Nosotros - 20+ años integrando tecnología | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Desde 2003, integramos tecnología para elevar la seguridad, continuidad y competitividad de territorios e infraestructuras. Conoce nuestro equipo y valores." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
        posterSrc="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="20+ años construyendo confianza con resultados medibles"
        subtitle="Desde 2003, integramos tecnología para elevar la seguridad, la continuidad y la competitividad de territorios e infraestructuras"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
            <a href="#equipo" className="flex items-center">
              Conocer el equipo
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="/proyectos">Ver proyectos</a>
          </Button>
        </div>
      </VideoHero>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-6">
                Quiénes Somos
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Desde 2003, <strong>Focus Ingeniería</strong> integra tecnología para elevar la seguridad, 
                la continuidad y la competitividad de territorios e infraestructuras. Somos especialistas 
                en soluciones llave en mano que transforman retos complejos en operaciones exitosas.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                    <Target className="h-6 w-6 text-cyan-500 mr-3" />
                    Misión
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Proveer soluciones de ingeniería innovadoras y de alta calidad con foco en seguridad, 
                    telecom, energía, software y UAS, garantizando la continuidad operativa de nuestros clientes.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center">
                    <Eye className="h-6 w-6 text-green-500 mr-3" />
                    Visión 2030
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Ser referentes en integración de seguridad, infraestructura e innovación digital 
                    para entornos más seguros y conectados en Colombia y la región.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://focusingenieria.com/wp-content/uploads/2025/08/PROYECTOS-1.png"
                alt="Equipo Focus Ingeniería"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-cyan-500 to-green-500 rounded-2xl p-6 text-white">
                <div className="text-3xl font-bold">20+</div>
                <div className="text-sm">Años de experiencia</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Los principios que guían cada decisión y acción en Focus Ingeniería
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center group hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-green-400 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-green-600 dark:from-cyan-700 dark:to-green-700">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Nuestros Números
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Más de dos décadas construyendo confianza y resultados medibles
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard number={210} label="Proyectos" suffix="+" />
            <StatCard number={25} label="Ciudades" suffix="+" />
            <StatCard number={20} label="Años de experiencia" suffix="+" />
            <StatCard number={50} label="Colaboradores" suffix="+" />
          </div>
        </Container>
      </section>

      {/* Team */}
      <section id="equipo" className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Nuestro Equipo
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Profesionales especializados comprometidos con la excelencia y la innovación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="relative mx-auto mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {member.name}
                  </CardTitle>
                  <CardDescription className="text-cyan-600 dark:text-cyan-400 font-medium">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Certificaciones y Cumplimiento
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Estándares internacionales que respaldan la calidad de nuestros procesos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Testimonios reales de organizaciones que han confiado en nosotros
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-base italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <p className="text-sm text-cyan-600 dark:text-cyan-400">{testimonial.role}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.organization}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Coverage */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Cobertura y Capacidades
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Infraestructura y recursos para atender proyectos de cualquier escala
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Cuadrillas Especializadas</h3>
              <p className="text-slate-600 dark:text-slate-400">Equipos técnicos certificados para instalación y mantenimiento</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Laboratorio de Pruebas</h3>
              <p className="text-slate-600 dark:text-slate-400">Validación y testing de equipos antes del despliegue</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">NOC/SOC</h3>
              <p className="text-slate-600 dark:text-slate-400">Monitoreo y soporte 24/7 para sistemas críticos</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">Cobertura Nacional</h3>
              <p className="text-slate-600 dark:text-slate-400">Presencia en las principales ciudades de Colombia</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Nuestra Sede Principal
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-cyan-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Dirección</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Calle 21 No. 18 - 16, Barrio Alarcón<br />
                      Bucaramanga, Santander, Colombia
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-cyan-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Teléfono</h3>
                    <p className="text-slate-600 dark:text-slate-400">+57 320-980-2552</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-cyan-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">Email</h3>
                    <p className="text-slate-600 dark:text-slate-400">info@focusingenieria.com</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button size="lg">
                  <a href="/contacto" className="flex items-center">
                    Contáctanos
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://focusingenieria.com/wp-content/uploads/2025/04/Captura-de-pantalla-2025-04-29-a-las-6.21.56-p.m.png"
                alt="Oficinas Focus Ingeniería"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};