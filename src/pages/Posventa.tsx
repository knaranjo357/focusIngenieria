import React, { useState } from 'react';
import { Wrench, Clock, Phone, MessageCircle, Search, FileText, AlertTriangle, CheckCircle, ArrowRight, Headphones } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Container } from '../components/layout/Container';

const services = [
  {
    icon: Wrench,
    title: 'Mantenimiento Correctivo',
    description: 'Reparación inmediata de fallas y averías en sistemas críticos',
    sla: '4 horas',
    coverage: '24/7',
    color: 'from-red-400 to-orange-400'
  },
  {
    icon: Clock,
    title: 'Mantenimiento Preventivo',
    description: 'Inspecciones programadas para prevenir fallas y optimizar rendimiento',
    sla: '48 horas',
    coverage: 'Horario laboral',
    color: 'from-blue-400 to-cyan-400'
  },
  {
    icon: FileText,
    title: 'Actualizaciones de Software',
    description: 'Instalación de parches, actualizaciones y nuevas funcionalidades',
    sla: '72 horas',
    coverage: 'Horario laboral',
    color: 'from-green-400 to-emerald-400'
  },
  {
    icon: MessageCircle,
    title: 'Capacitación Técnica',
    description: 'Entrenamiento especializado para operadores y administradores',
    sla: '1 semana',
    coverage: 'Programado',
    color: 'from-purple-400 to-pink-400'
  }
];

const slaLevels = [
  {
    level: 'Crítico',
    description: 'Sistemas de seguridad pública, emergencias',
    responseTime: '1 hora',
    resolutionTime: '4 horas',
    availability: '24/7/365',
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  },
  {
    level: 'Alto',
    description: 'Infraestructura crítica, centros de control',
    responseTime: '2 horas',
    resolutionTime: '8 horas',
    availability: '24/7',
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
  },
  {
    level: 'Medio',
    description: 'Sistemas operativos, conectividad',
    responseTime: '4 horas',
    resolutionTime: '24 horas',
    availability: 'Lun-Vie 7AM-7PM',
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
  },
  {
    level: 'Estándar',
    description: 'Mantenimiento preventivo, capacitación',
    responseTime: '24 horas',
    resolutionTime: '72 horas',
    availability: 'Lun-Vie 8AM-5PM',
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  }
];

const faqs = [
  {
    question: '¿Cómo puedo reportar una falla o incidencia?',
    answer: 'Puedes reportar incidencias a través de nuestro portal web, llamando a la línea de soporte 24/7, o enviando un WhatsApp. Cada reporte genera un ticket con ID único para seguimiento.'
  },
  {
    question: '¿Qué incluye el mantenimiento preventivo?',
    answer: 'Incluye inspección visual, limpieza de equipos, verificación de conexiones, actualización de firmware, pruebas de funcionalidad, calibración de sensores y reporte detallado del estado.'
  },
  {
    question: '¿Tienen repuestos disponibles inmediatamente?',
    answer: 'Mantenemos un inventario estratégico de repuestos críticos. Para componentes especializados, tenemos acuerdos con fabricantes para entrega en 24-48 horas.'
  },
  {
    question: '¿Ofrecen soporte remoto?',
    answer: 'Sí, muchas incidencias se resuelven remotamente a través de nuestro NOC/SOC. Esto permite diagnóstico inmediato y resolución rápida sin necesidad de desplazamiento.'
  },
  {
    question: '¿Cómo consulto el estado de mi ticket?',
    answer: 'Puedes consultar el estado ingresando el ID del ticket en nuestro portal web, o contactando directamente a tu asesor de cuenta asignado.'
  },
  {
    question: '¿Qué pasa si mi sistema falla fuera del horario laboral?',
    answer: 'Para sistemas críticos con SLA 24/7, tenemos guardia técnica permanente. El tiempo de respuesta varía según el nivel de criticidad del sistema.'
  }
];

export const Posventa = () => {
  const [ticketId, setTicketId] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-16">
      {/* SEO Meta Tags */}
      <title>Posventa y Soporte Técnico | Focus Ingeniería</title>
      <meta 
        name="description" 
        content="Soporte técnico especializado 24/7, mantenimiento preventivo y correctivo, actualizaciones y capacitación. Garantizamos la continuidad operativa de tus sistemas." 
      />

      {/* Video Hero */}
      <VideoHero
        videoSrc="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
        posterSrc="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Soporte que garantiza continuidad operativa"
        subtitle="Mantenimiento especializado, soporte 24/7 y actualizaciones para que tus sistemas funcionen siempre al máximo rendimiento"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
            <a href="#crear-ticket" className="flex items-center">
              Crear ticket
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
            <a href="tel:+573209802552" className="flex items-center">
              <Phone className="mr-2 h-5 w-5" />
              Línea de emergencia
            </a>
          </Button>
        </div>
      </VideoHero>

      {/* Quick Actions */}
      <section className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-orange-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Reportar Emergencia</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Fallas críticas que requieren atención inmediata</p>
                <Button size="sm" className="w-full bg-red-500 hover:bg-red-600">
                  <a href="tel:+573209802552">Llamar ahora</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Crear Ticket</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Reportar incidencias no críticas</p>
                <Button size="sm" className="w-full" variant="outline">
                  <a href="#crear-ticket">Crear ticket</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Consultar Estado</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Seguimiento de tickets existentes</p>
                <Button size="sm" className="w-full" variant="outline">
                  <a href="#consultar-ticket">Consultar</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">WhatsApp</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Soporte rápido por chat</p>
                <Button size="sm" className="w-full bg-green-500 hover:bg-green-600">
                  <a href="https://wa.me/573209802552">Chatear</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Services Catalog */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Catálogo de Servicios
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Servicios especializados para garantizar el óptimo funcionamiento de tus sistemas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {service.title}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge variant="secondary">SLA: {service.sla}</Badge>
                          <Badge variant="default">{service.coverage}</Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SLA Levels */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Niveles de Servicio (SLA)
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Tiempos de respuesta garantizados según la criticidad de tus sistemas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {slaLevels.map((sla, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge className={sla.color}>{sla.level}</Badge>
                  </div>
                  <CardDescription className="text-sm mb-4">
                    {sla.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Respuesta</div>
                      <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{sla.responseTime}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Resolución</div>
                      <div className="text-lg font-bold text-slate-900 dark:text-slate-100">{sla.resolutionTime}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Disponibilidad</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">{sla.availability}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Create Ticket Form */}
      <section id="crear-ticket" className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Crear Ticket de Soporte
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Describe tu incidencia y nuestro equipo técnico te contactará según el SLA correspondiente
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Información del Ticket</CardTitle>
                <CardDescription>
                  Completa todos los campos para una atención más eficiente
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
                        Organización
                      </label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                        placeholder="Nombre de tu organización"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Tipo de servicio *
                      </label>
                      <select
                        required
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      >
                        <option value="">Selecciona el tipo</option>
                        <option value="correctivo">Mantenimiento Correctivo</option>
                        <option value="preventivo">Mantenimiento Preventivo</option>
                        <option value="actualizacion">Actualización de Software</option>
                        <option value="capacitacion">Capacitación Técnica</option>
                        <option value="consulta">Consulta Técnica</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Prioridad *
                      </label>
                      <select
                        required
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      >
                        <option value="">Selecciona la prioridad</option>
                        <option value="critica">Crítica (Sistema caído)</option>
                        <option value="alta">Alta (Funcionalidad afectada)</option>
                        <option value="media">Media (Problema menor)</option>
                        <option value="baja">Baja (Consulta general)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Asunto *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      placeholder="Resumen breve del problema"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Descripción detallada *
                    </label>
                    <textarea
                      rows={5}
                      required
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      placeholder="Describe el problema con el mayor detalle posible: qué pasó, cuándo ocurrió, pasos para reproducir, mensajes de error, etc."
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Adjuntar archivos
                    </label>
                    <input
                      type="file"
                      multiple
                      accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt"
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                    />
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Capturas de pantalla, logs, documentos (máx. 10MB por archivo)
                    </p>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="privacy-ticket"
                      required
                      className="mt-1 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                    />
                    <label htmlFor="privacy-ticket" className="text-sm text-slate-600 dark:text-slate-400">
                      Acepto el tratamiento de mis datos personales para la gestión del soporte técnico
                    </label>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <FileText className="mr-2 h-5 w-5" />
                    Crear Ticket
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Ticket Status Check */}
      <section id="consultar-ticket" className="py-20 bg-white dark:bg-slate-900">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Consultar Estado del Ticket
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Ingresa el ID de tu ticket para consultar el estado y seguimiento
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      ID del Ticket
                    </label>
                    <input
                      type="text"
                      value={ticketId}
                      onChange={(e) => setTicketId(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500"
                      placeholder="Ej: FI-2024-001234"
                    />
                  </div>
                  <Button className="w-full">
                    <Search className="mr-2 h-4 w-4" />
                    Consultar Estado
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Respuestas a las consultas más comunes sobre nuestros servicios de soporte
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="group">
                <CardHeader 
                  className="cursor-pointer"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {faq.question}
                    </CardTitle>
                    <div className={`transform transition-transform duration-200 ${expandedFaq === index ? 'rotate-180' : ''}`}>
                      <ArrowRight className="h-5 w-5 text-slate-400" />
                    </div>
                  </div>
                </CardHeader>
                {expandedFaq === index && (
                  <CardContent className="pt-0">
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Emergency */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-orange-600 dark:from-red-700 dark:to-orange-700">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              ¿Emergencia Crítica?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Para fallas críticas que afecten la seguridad o continuidad operativa, contáctanos inmediatamente
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-white text-red-600 hover:bg-slate-100">
                <a href="tel:+573209802552" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Línea de Emergencia 24/7
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
                <a href="https://wa.me/573209802552" className="flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Prioritario
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <Headphones className="h-5 w-5 mr-2" />
              <span className="text-sm opacity-75">
                Tiempo de respuesta garantizado: 1 hora para emergencias críticas
              </span>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};