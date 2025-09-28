import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, Users, TrendingUp, ArrowRight, Send, Star, Award } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Container } from '../components/layout/Container';

const benefits = [
  'Salario competitivo y bonificaciones por desempeño',
  'Seguro médico familiar completo',
  'Capacitación técnica continua y certificaciones',
  'Flexibilidad horaria y trabajo remoto híbrido',
  'Oportunidades de crecimiento profesional',
  'Ambiente de trabajo colaborativo e innovador'
];

const process = [
  {
    step: '01',
    title: 'Aplicación',
    description: 'Envía tu CV y carta de presentación a través de nuestro portal'
  },
  {
    step: '02',
    title: 'Revisión',
    description: 'Nuestro equipo de RRHH evalúa tu perfil y experiencia'
  },
  {
    step: '03',
    title: 'Entrevista',
    description: 'Entrevista técnica y cultural con el equipo correspondiente'
  },
  {
    step: '04',
    title: 'Incorporación',
    description: 'Onboarding completo y asignación a proyectos desafiantes'
  }
];

const jobs = [
  {
    id: 1,
    title: 'Ingeniero de Sistemas Senior',
    department: 'SIAC - Smart Innovation',
    location: 'Bucaramanga',
    type: 'Tiempo completo',
    seniority: 'Senior',
    salary: '$4,500,000 - $6,000,000',
    description: 'Buscamos un ingeniero senior para liderar proyectos de transformación digital y desarrollo de software a medida.',
    requirements: [
      '5+ años de experiencia en desarrollo de software',
      'Dominio de React, Node.js, Python',
      'Experiencia con arquitecturas cloud (AWS/Azure)',
      'Conocimientos en DevOps y CI/CD',
      'Inglés intermedio-avanzado'
    ],
    responsibilities: [
      'Liderar equipos de desarrollo de software',
      'Diseñar arquitecturas escalables y seguras',
      'Mentorear desarrolladores junior',
      'Colaborar con clientes en definición de requerimientos'
    ],
    posted: '2024-01-10',
    slug: 'ingeniero-sistemas-senior'
  },
  {
    id: 2,
    title: 'Especialista en Ciberseguridad',
    department: 'SIAC - Smart Innovation',
    location: 'Bucaramanga',
    type: 'Tiempo completo',
    seniority: 'Semi-senior',
    salary: '$3,800,000 - $5,200,000',
    description: 'Únete a nuestro equipo de ciberseguridad para proteger infraestructuras críticas y sistemas sensibles.',
    requirements: [
      '3+ años en ciberseguridad',
      'Certificaciones CISSP, CEH o similares',
      'Experiencia en SOC y análisis de amenazas',
      'Conocimientos en pentesting y hardening',
      'Capacidad de trabajo bajo presión'
    ],
    responsibilities: [
      'Monitorear y analizar amenazas de seguridad',
      'Implementar controles de seguridad',
      'Realizar auditorías de seguridad',
      'Responder a incidentes de ciberseguridad'
    ],
    posted: '2024-01-08',
    slug: 'especialista-ciberseguridad'
  },
  {
    id: 3,
    title: 'Técnico en Videovigilancia',
    department: 'SAC - Smart Security',
    location: 'Bucaramanga',
    type: 'Tiempo completo',
    seniority: 'Junior',
    salary: '$2,200,000 - $2,800,000',
    description: 'Oportunidad para técnicos que quieran especializarse en sistemas de videovigilancia y seguridad electrónica.',
    requirements: [
      'Técnico o tecnólogo en electrónica/telecomunicaciones',
      '1+ años de experiencia en CCTV',
      'Conocimientos en redes IP',
      'Disponibilidad para trabajo en campo',
      'Licencia de conducción vigente'
    ],
    responsibilities: [
      'Instalar y configurar sistemas de videovigilancia',
      'Realizar mantenimiento preventivo y correctivo',
      'Brindar soporte técnico a clientes',
      'Documentar procedimientos técnicos'
    ],
    posted: '2024-01-05',
    slug: 'tecnico-videovigilancia'
  },
  {
    id: 4,
    title: 'Piloto de Drones Certificado',
    department: 'UAS - SkyGuard',
    location: 'Bucaramanga',
    type: 'Tiempo completo',
    seniority: 'Semi-senior',
    salary: '$3,200,000 - $4,500,000',
    description: 'Buscamos piloto certificado para operaciones especializadas de inspección y monitoreo con drones.',
    requirements: [
      'Licencia RPAS vigente (UAEAC)',
      '2+ años de experiencia en operaciones UAS',
      'Conocimientos en fotogrametría y LiDAR',
      'Experiencia en inspección de infraestructura',
      'Disponibilidad para viajes'
    ],
    responsibilities: [
      'Planificar y ejecutar misiones de vuelo',
      'Operar drones especializados con sensores',
      'Procesar y analizar datos capturados',
      'Mantener equipos en óptimas condiciones'
    ],
    posted: '2024-01-03',
    slug: 'piloto-drones-certificado'
  },
  {
    id: 5,
    title: 'Ingeniero de Telecomunicaciones',
    department: 'MET - City Solutions',
    location: 'Bucaramanga',
    type: 'Tiempo completo',
    seniority: 'Semi-senior',
    salary: '$3,500,000 - $4,800,000',
    description: 'Únete a nuestro equipo para diseñar e implementar soluciones de conectividad para ciudades inteligentes.',
    requirements: [
      'Ingeniería en telecomunicaciones o afines',
      '3+ años en proyectos de telecomunicaciones',
      'Experiencia en fibra óptica y redes inalámbricas',
      'Conocimientos en protocolos de red',
      'Capacidad de liderazgo técnico'
    ],
    responsibilities: [
      'Diseñar arquitecturas de red',
      'Supervisar instalaciones de telecomunicaciones',
      'Optimizar rendimiento de redes',
      'Coordinar con equipos multidisciplinarios'
    ],
    posted: '2024-01-01',
    slug: 'ingeniero-telecomunicaciones'
  }
];

export const Empleo = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('Todos');
  const [selectedSeniority, setSelectedSeniority] = useState('Todos');
  const [selectedLocation, setSelectedLocation] = useState('Todas');

  const departments = ['Todos', 'SAC - Smart Security', 'MET - City Solutions', 'SIAC - Smart Innovation', 'UAS - SkyGuard'];
  const seniorities = ['Todos', 'Junior', 'Semi-senior', 'Senior'];
  const locations = ['Todas', 'Bucaramanga', 'Medellín', 'Bogotá'];

  const filteredJobs = jobs.filter(job => {
    const matchesDepartment = selectedDepartment === 'Todos' || job.department === selectedDepartment;
    const matchesSeniority = selectedSeniority === 'Todos' || job.seniority === selectedSeniority;
    const matchesLocation = selectedLocation === 'Todas' || job.location === selectedLocation;
    return matchesDepartment && matchesSeniority && matchesLocation;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>Empleo - Únete a nuestro equipo | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Crece con un equipo que ejecuta proyectos reales de impacto. Descubre oportunidades de carrera en Focus Ingeniería y forma parte de la transformación tecnológica." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
        posterSrc="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Crece con un equipo que ejecuta proyectos reales de impacto"
        subtitle="Únete a Focus Ingeniería y forma parte de la transformación tecnológica de ciudades y organizaciones"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
            <a href="#vacantes" className="flex items-center">
              Ver vacantes
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="#cultura">Conocer cultura</a>
          </Button>
        </div>
      </VideoHero>

      {/* Why Work With Us */}
      <section id="cultura" className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              ¿Por Qué Trabajar en Focus?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Más que un trabajo, una oportunidad de crecimiento profesional y personal en proyectos que transforman territorios
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-400 to-green-400 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  Crecimiento Profesional
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Oportunidades reales de desarrollo en proyectos desafiantes con tecnología de vanguardia
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-green-400 to-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  Equipo Colaborativo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Ambiente de trabajo inclusivo donde cada idea cuenta y se valora la diversidad de perspectivas
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 group-hover:scale-110 transition-transform duration-300">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  Impacto Real
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Proyectos que transforman ciudades y mejoran la vida de miles de personas
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Benefits */}
          <div className="bg-slate-50 dark:bg-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6 text-center">
              Beneficios y Compensación
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                  <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Proceso de Selección
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Un proceso transparente y eficiente diseñado para conocerte mejor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-green-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400 to-green-400 transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Job Filters */}
      <section id="vacantes" className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Container>
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Vacantes Disponibles
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Encuentra la oportunidad perfecta para tu perfil profesional
            </p>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Unidad de Negocio
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Nivel de Experiencia
              </label>
              <select
                value={selectedSeniority}
                onChange={(e) => setSelectedSeniority(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {seniorities.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Ubicación
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-400">
            {filteredJobs.length} vacante{filteredJobs.length !== 1 ? 's' : ''} disponible{filteredJobs.length !== 1 ? 's' : ''}
          </p>
        </Container>
      </section>

      {/* Jobs List */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {job.title}
                        </CardTitle>
                        <Badge variant="secondary">{job.seniority}</Badge>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {job.department}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {job.type}
                        </div>
                        <div className="flex items-center font-medium text-green-600 dark:text-green-400">
                          <Star className="h-4 w-4 mr-1" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        Publicado: {formatDate(job.posted)}
                      </span>
                      <Button>
                        <a href={`/empleo/${job.slug}`} className="flex items-center">
                          Ver detalles
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {job.description}
                  </CardDescription>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Requisitos principales:</h4>
                      <ul className="space-y-1">
                        {job.requirements.slice(0, 3).map((req, index) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Responsabilidades:</h4>
                      <ul className="space-y-1">
                        {job.responsibilities.slice(0, 3).map((resp, index) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                No hay vacantes disponibles
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Intenta ajustar los filtros o únete a nuestra base de talento
              </p>
              <Button>
                <a href="#talento">Unirme a base de talento</a>
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Talent Pool */}
      <section id="talento" className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Únete a Nuestra Base de Talento
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              ¿No encontraste la vacante perfecta? Déjanos tu información y te contactaremos cuando tengamos oportunidades que se ajusten a tu perfil.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Formulario de Interés</CardTitle>
                <CardDescription className="text-center">
                  Completa la información y adjunta tu CV
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                        placeholder="+57 300 123 4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Área de interés
                      </label>
                      <select className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500">
                        <option value="">Selecciona un área</option>
                        <option value="sac">SAC - Smart Security</option>
                        <option value="met">MET - City Solutions</option>
                        <option value="siac">SIAC - Smart Innovation</option>
                        <option value="uas">UAS - SkyGuard</option>
                        <option value="admin">Administración</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Adjuntar CV *
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                    />
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Formatos aceptados: PDF, DOC, DOCX (máx. 5MB)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Carta de presentación
                    </label>
                    <textarea
                      rows={4}
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      placeholder="Cuéntanos por qué te interesa trabajar en Focus Ingeniería..."
                    ></textarea>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      className="mt-1 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                    />
                    <label htmlFor="privacy" className="text-sm text-slate-600 dark:text-slate-400">
                      Acepto el tratamiento de mis datos personales de acuerdo con la{' '}
                      <a href="/politicas/privacidad" className="text-cyan-600 dark:text-cyan-400 hover:underline">
                        Política de Privacidad
                      </a>
                    </label>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-5 w-5" />
                    Enviar aplicación
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
};