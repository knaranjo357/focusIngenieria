import { useState } from 'react';
import { AlertTriangle, ArrowRight, ChevronDown, Clock, FileText, Headphones, MessageCircle, Phone, Search, Wrench } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Button } from '../components/ui/button';
import { Container } from '../components/layout/Container';
import { useSite } from '../lib/site-context';

const content = {
  es: {
    heroTitle: 'Soporte que protege la continuidad operativa',
    heroSubtitle: 'Mantenimiento especializado, atención prioritaria y evolución técnica para que tus sistemas sigan respondiendo cuando más importan.',
    heroPrimary: 'Crear ticket',
    heroSecondary: 'Línea de emergencia',
    quickKicker: 'Acceso directo',
    quickTitle: 'Elige la ruta según tu necesidad.',
    quickActions: [
      { icon: AlertTriangle, title: 'Reportar emergencia', description: 'Fallas críticas que requieren atención inmediata.', action: 'Llamar ahora', href: 'tel:+573209802552' },
      { icon: FileText, title: 'Crear ticket', description: 'Registra una incidencia no crítica con toda la información.', action: 'Crear ticket', href: '#crear-ticket' },
      { icon: Search, title: 'Consultar estado', description: 'Haz seguimiento a un ticket existente.', action: 'Consultar', href: '#consultar-ticket' },
      { icon: MessageCircle, title: 'WhatsApp', description: 'Canal rápido para orientación inicial.', action: 'Iniciar chat', href: 'whatsapp' },
    ],
    catalogKicker: 'Ciclo de soporte',
    catalogTitle: 'Servicios para mantener la operación disponible.',
    catalogIntro: 'Atendemos fallas, anticipamos riesgos y transferimos conocimiento para extender la vida útil de cada sistema.',
    services: [
      { icon: Wrench, title: 'Mantenimiento correctivo', description: 'Diagnóstico y reparación de fallas en sistemas críticos.', sla: '4 horas', coverage: '24/7' },
      { icon: Clock, title: 'Mantenimiento preventivo', description: 'Inspecciones programadas para anticipar fallas y optimizar el rendimiento.', sla: '48 horas', coverage: 'Horario laboral' },
      { icon: FileText, title: 'Actualizaciones de software', description: 'Instalación de parches, versiones y nuevas funcionalidades.', sla: '72 horas', coverage: 'Horario laboral' },
      { icon: MessageCircle, title: 'Capacitación técnica', description: 'Entrenamiento especializado para operadores y administradores.', sla: '1 semana', coverage: 'Programado' },
    ],
    slaKicker: 'Acuerdos de servicio',
    slaTitle: 'La respuesta se prioriza según el impacto.',
    slaIntro: 'Los tiempos se asignan de acuerdo con la criticidad del sistema y la cobertura contratada.',
    slaLevels: [
      { level: 'Crítico', description: 'Sistemas de seguridad pública y emergencias.', responseTime: '1 hora', resolutionTime: '4 horas', availability: '24/7/365' },
      { level: 'Alto', description: 'Infraestructura crítica y centros de control.', responseTime: '2 horas', resolutionTime: '8 horas', availability: '24/7' },
      { level: 'Medio', description: 'Sistemas operativos y conectividad.', responseTime: '4 horas', resolutionTime: '24 horas', availability: 'Lun–Vie · 7:00–19:00' },
      { level: 'Estándar', description: 'Mantenimiento preventivo y capacitación.', responseTime: '24 horas', resolutionTime: '72 horas', availability: 'Lun–Vie · 8:00–17:00' },
    ],
    response: 'Respuesta',
    resolution: 'Resolución',
    availability: 'Disponibilidad',
    formKicker: 'Mesa de ayuda',
    formTitle: 'Crear ticket de soporte.',
    formIntro: 'Describe la incidencia con el mayor contexto posible. El equipo técnico la clasificará según el SLA correspondiente.',
    ticketInfo: 'Información del ticket',
    ticketInfoHelp: 'Completa los campos requeridos para facilitar el diagnóstico.',
    fullName: 'Nombre completo',
    fullNamePlaceholder: 'Tu nombre completo',
    email: 'Correo electrónico',
    emailPlaceholder: 'tu@empresa.com',
    phone: 'Teléfono',
    organization: 'Organización',
    organizationPlaceholder: 'Nombre de tu organización',
    serviceType: 'Tipo de servicio',
    selectType: 'Selecciona el tipo',
    serviceOptions: [
      { value: 'correctivo', label: 'Mantenimiento correctivo' },
      { value: 'preventivo', label: 'Mantenimiento preventivo' },
      { value: 'actualizacion', label: 'Actualización de software' },
      { value: 'capacitacion', label: 'Capacitación técnica' },
      { value: 'consulta', label: 'Consulta técnica' },
    ],
    priority: 'Prioridad',
    selectPriority: 'Selecciona la prioridad',
    priorityOptions: [
      { value: 'critica', label: 'Crítica · Sistema caído' },
      { value: 'alta', label: 'Alta · Funcionalidad afectada' },
      { value: 'media', label: 'Media · Problema menor' },
      { value: 'baja', label: 'Baja · Consulta general' },
    ],
    subject: 'Asunto',
    subjectPlaceholder: 'Resumen breve del problema',
    description: 'Descripción detallada',
    descriptionPlaceholder: 'Describe qué ocurrió, cuándo comenzó, cómo reproducirlo y qué mensajes de error observaste.',
    attachments: 'Adjuntar archivos',
    attachmentsHelp: 'Capturas, registros o documentos. Máximo 10 MB por archivo.',
    privacy: 'Acepto el tratamiento de mis datos personales para gestionar esta solicitud de soporte.',
    createTicket: 'Crear ticket',
    statusKicker: 'Seguimiento',
    statusTitle: 'Consultar estado del ticket.',
    statusIntro: 'Ingresa el identificador asignado para revisar el estado y el seguimiento.',
    ticketId: 'ID del ticket',
    ticketPlaceholder: 'Ej.: FI-2026-001234',
    checkStatus: 'Consultar estado',
    faqKicker: 'Preguntas frecuentes',
    faqTitle: 'Respuestas antes de abrir un ticket.',
    faqIntro: 'Información práctica sobre canales, mantenimiento, repuestos y cobertura.',
    faqs: [
      { question: '¿Cómo puedo reportar una falla o incidencia?', answer: 'Puedes registrarla en este portal, llamar a la línea de soporte o escribir por WhatsApp. Cada reporte debe generar un identificador único para seguimiento.' },
      { question: '¿Qué incluye el mantenimiento preventivo?', answer: 'Incluye inspección visual, limpieza, verificación de conexiones, actualización de firmware, pruebas funcionales, calibración y un reporte del estado.' },
      { question: '¿Tienen repuestos disponibles inmediatamente?', answer: 'Mantenemos inventario estratégico de componentes críticos y acuerdos con fabricantes para piezas especializadas.' },
      { question: '¿Ofrecen soporte remoto?', answer: 'Sí. Cuando la arquitectura lo permite, el equipo realiza diagnóstico y atención remota para reducir el tiempo de respuesta.' },
      { question: '¿Cómo consulto el estado de mi ticket?', answer: 'Ingresa el ID en la sección de seguimiento o contacta al asesor asignado a tu cuenta.' },
      { question: '¿Qué pasa si el sistema falla fuera del horario laboral?', answer: 'Los sistemas críticos con cobertura 24/7 cuentan con guardia técnica. El tiempo de respuesta depende del nivel de servicio contratado.' },
    ],
    emergencyTitle: '¿Una falla está afectando una operación crítica?',
    emergencyText: 'Para incidentes que comprometan la seguridad o la continuidad, comunícate de inmediato por el canal prioritario.',
    emergencyCall: 'Línea de emergencia 24/7',
    emergencyWhatsapp: 'WhatsApp prioritario',
    emergencySla: 'Tiempo objetivo de respuesta: 1 hora para emergencias críticas.',
    whatsappMessage: 'Hola Focus Ingeniería, necesito orientación de soporte técnico.',
  },
  en: {
    heroTitle: 'Support that protects operational continuity',
    heroSubtitle: 'Specialized maintenance, priority assistance and technical evolution so your systems keep responding when they matter most.',
    heroPrimary: 'Create a ticket',
    heroSecondary: 'Emergency line',
    quickKicker: 'Direct access',
    quickTitle: 'Choose the path that matches your need.',
    quickActions: [
      { icon: AlertTriangle, title: 'Report an emergency', description: 'Critical failures that require immediate attention.', action: 'Call now', href: 'tel:+573209802552' },
      { icon: FileText, title: 'Create a ticket', description: 'Register a non-critical incident with complete information.', action: 'Create ticket', href: '#crear-ticket' },
      { icon: Search, title: 'Check status', description: 'Track an existing support ticket.', action: 'Check status', href: '#consultar-ticket' },
      { icon: MessageCircle, title: 'WhatsApp', description: 'A quick channel for initial guidance.', action: 'Start chat', href: 'whatsapp' },
    ],
    catalogKicker: 'Support cycle',
    catalogTitle: 'Services that keep the operation available.',
    catalogIntro: 'We resolve failures, anticipate risk and transfer knowledge to extend the useful life of every system.',
    services: [
      { icon: Wrench, title: 'Corrective maintenance', description: 'Diagnosis and repair of failures in critical systems.', sla: '4 hours', coverage: '24/7' },
      { icon: Clock, title: 'Preventive maintenance', description: 'Scheduled inspections to anticipate failures and optimize performance.', sla: '48 hours', coverage: 'Business hours' },
      { icon: FileText, title: 'Software updates', description: 'Installation of patches, versions and new functionality.', sla: '72 hours', coverage: 'Business hours' },
      { icon: MessageCircle, title: 'Technical training', description: 'Specialized training for operators and administrators.', sla: '1 week', coverage: 'Scheduled' },
    ],
    slaKicker: 'Service agreements',
    slaTitle: 'Response is prioritized by impact.',
    slaIntro: 'Times are assigned according to system criticality and contracted coverage.',
    slaLevels: [
      { level: 'Critical', description: 'Public safety and emergency systems.', responseTime: '1 hour', resolutionTime: '4 hours', availability: '24/7/365' },
      { level: 'High', description: 'Critical infrastructure and control centers.', responseTime: '2 hours', resolutionTime: '8 hours', availability: '24/7' },
      { level: 'Medium', description: 'Operational systems and connectivity.', responseTime: '4 hours', resolutionTime: '24 hours', availability: 'Mon–Fri · 7:00–19:00' },
      { level: 'Standard', description: 'Preventive maintenance and training.', responseTime: '24 hours', resolutionTime: '72 hours', availability: 'Mon–Fri · 8:00–17:00' },
    ],
    response: 'Response',
    resolution: 'Resolution',
    availability: 'Availability',
    formKicker: 'Service desk',
    formTitle: 'Create a support ticket.',
    formIntro: 'Describe the incident with as much context as possible. The technical team will classify it under the corresponding SLA.',
    ticketInfo: 'Ticket information',
    ticketInfoHelp: 'Complete the required fields to make diagnosis more efficient.',
    fullName: 'Full name',
    fullNamePlaceholder: 'Your full name',
    email: 'Email',
    emailPlaceholder: 'you@company.com',
    phone: 'Phone',
    organization: 'Organization',
    organizationPlaceholder: 'Your organization name',
    serviceType: 'Service type',
    selectType: 'Select a type',
    serviceOptions: [
      { value: 'correctivo', label: 'Corrective maintenance' },
      { value: 'preventivo', label: 'Preventive maintenance' },
      { value: 'actualizacion', label: 'Software update' },
      { value: 'capacitacion', label: 'Technical training' },
      { value: 'consulta', label: 'Technical inquiry' },
    ],
    priority: 'Priority',
    selectPriority: 'Select a priority',
    priorityOptions: [
      { value: 'critica', label: 'Critical · System down' },
      { value: 'alta', label: 'High · Functionality affected' },
      { value: 'media', label: 'Medium · Minor issue' },
      { value: 'baja', label: 'Low · General inquiry' },
    ],
    subject: 'Subject',
    subjectPlaceholder: 'Brief summary of the issue',
    description: 'Detailed description',
    descriptionPlaceholder: 'Describe what happened, when it started, how to reproduce it and any error messages you observed.',
    attachments: 'Attach files',
    attachmentsHelp: 'Screenshots, logs or documents. Maximum 10 MB per file.',
    privacy: 'I consent to the processing of my personal data to manage this support request.',
    createTicket: 'Create ticket',
    statusKicker: 'Tracking',
    statusTitle: 'Check ticket status.',
    statusIntro: 'Enter the assigned identifier to review status and follow-up.',
    ticketId: 'Ticket ID',
    ticketPlaceholder: 'Example: FI-2026-001234',
    checkStatus: 'Check status',
    faqKicker: 'Frequently asked questions',
    faqTitle: 'Answers before opening a ticket.',
    faqIntro: 'Practical information about channels, maintenance, spare parts and coverage.',
    faqs: [
      { question: 'How can I report a failure or incident?', answer: 'You can register it through this portal, call the support line or contact us through WhatsApp. Every report should receive a unique tracking identifier.' },
      { question: 'What is included in preventive maintenance?', answer: 'It includes visual inspection, cleaning, connection checks, firmware updates, functional tests, calibration and a condition report.' },
      { question: 'Are spare parts available immediately?', answer: 'We maintain strategic inventory for critical components and manufacturer agreements for specialized parts.' },
      { question: 'Do you offer remote support?', answer: 'Yes. When the architecture allows it, the team performs remote diagnosis and assistance to reduce response time.' },
      { question: 'How do I check my ticket status?', answer: 'Enter the ticket ID in the tracking section or contact the account representative assigned to you.' },
      { question: 'What happens if the system fails outside business hours?', answer: 'Critical systems with 24/7 coverage have an on-call technical team. Response time depends on the contracted service level.' },
    ],
    emergencyTitle: 'Is a failure affecting a critical operation?',
    emergencyText: 'For incidents that compromise safety or continuity, contact the priority channel immediately.',
    emergencyCall: '24/7 emergency line',
    emergencyWhatsapp: 'Priority WhatsApp',
    emergencySla: 'Target response time: 1 hour for critical emergencies.',
    whatsappMessage: 'Hello Focus Ingeniería, I need technical support guidance.',
  },
} as const;

const inputClass = 'w-full rounded-sm border border-slate-300 bg-white p-3 text-slate-950 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/25 dark:border-white/15 dark:bg-[#0d100f] dark:text-white';

export const Posventa = () => {
  const [ticketId, setTicketId] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const { locale } = useSite();
  const t = content[locale];
  const whatsappHref = 'https://wa.me/573209802552?text=' + encodeURIComponent(t.whatsappMessage);

  return (
    <div className="min-h-screen bg-[#f6f6f2] pt-16 text-slate-950 dark:bg-[#080a09] dark:text-white">
      <VideoHero videoSrc="" posterSrc="/media/project-wifi.jpg" title={t.heroTitle} subtitle={t.heroSubtitle}>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400">
            <a href="#crear-ticket" className="flex items-center" aria-label={t.heroPrimary}>{t.heroPrimary}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black">
            <a href="tel:+573209802552" className="flex items-center" aria-label={t.heroSecondary}><Phone className="mr-2 h-5 w-5" aria-hidden="true" />{t.heroSecondary}</a>
          </Button>
        </div>
      </VideoHero>

      <section className="bg-white py-16 dark:bg-[#0d100f] lg:py-20" aria-labelledby="support-actions-title">
        <Container>
          <div className="grid gap-6 border-b border-slate-300 pb-8 dark:border-white/15 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.quickKicker}</p><h2 id="support-actions-title" className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.quickTitle}</h2></div>
          </div>
          <div className="mt-10 grid border-l border-t border-slate-300 dark:border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {t.quickActions.map((item, index) => {
              const Icon = item.icon;
              const href = item.href === 'whatsapp' ? whatsappHref : item.href;
              return (
                <article key={item.title} className="flex min-h-[300px] flex-col border-b border-r border-slate-300 p-7 dark:border-white/15">
                  <div className="flex items-center justify-between"><span className="font-mono text-xs text-orange-600 dark:text-orange-400">0{index + 1}</span><Icon className="h-6 w-6 text-orange-500" aria-hidden="true" /></div>
                  <h3 className="mt-14 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                  <a href={href} className="mt-6 inline-flex items-center gap-2 border-b border-orange-500 pb-2 text-sm font-semibold" aria-label={item.action}>{item.action}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28" aria-labelledby="support-catalog-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.catalogKicker}</p><h2 id="support-catalog-title" className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.catalogTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.catalogIntro}</p>
          </div>
          <div className="mt-12 border-t border-slate-300 dark:border-white/15">
            {t.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="grid gap-5 border-b border-slate-300 py-7 dark:border-white/15 md:grid-cols-[64px_1fr_auto] md:items-center">
                  <span className="grid h-12 w-12 place-items-center bg-orange-500 text-[#080a09]"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <div><p className="font-mono text-[10px] tracking-[.18em] text-orange-600 dark:text-orange-400">0{index + 1}</p><h3 className="mt-2 text-2xl font-semibold">{service.title}</h3><p className="mt-2 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">{service.description}</p></div>
                  <dl className="grid grid-cols-2 gap-5 text-sm md:min-w-[240px]"><div><dt className="text-slate-500">SLA</dt><dd className="mt-1 font-semibold">{service.sla}</dd></div><div><dt className="text-slate-500">{t.availability}</dt><dd className="mt-1 font-semibold">{service.coverage}</dd></div></dl>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-28" aria-labelledby="sla-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-400">{t.slaKicker}</p><h2 id="sla-title" className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.slaTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-400 lg:justify-self-end">{t.slaIntro}</p>
          </div>
          <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {t.slaLevels.map((sla, index) => (
              <article key={sla.level} className="min-h-[360px] border-b border-r border-white/15 p-7">
                <span className={index === 0 ? 'inline-flex bg-orange-500 px-3 py-1 font-mono text-[10px] uppercase tracking-[.18em] text-black' : 'inline-flex border border-orange-500 px-3 py-1 font-mono text-[10px] uppercase tracking-[.18em] text-orange-400'}>{sla.level}</span>
                <p className="mt-6 min-h-[72px] leading-7 text-slate-300">{sla.description}</p>
                <dl className="mt-6 space-y-4 border-t border-white/15 pt-5">
                  <div><dt className="text-xs uppercase tracking-[.12em] text-slate-500">{t.response}</dt><dd className="mt-1 text-lg font-semibold">{sla.responseTime}</dd></div>
                  <div><dt className="text-xs uppercase tracking-[.12em] text-slate-500">{t.resolution}</dt><dd className="mt-1 text-lg font-semibold">{sla.resolutionTime}</dd></div>
                  <div><dt className="text-xs uppercase tracking-[.12em] text-slate-500">{t.availability}</dt><dd className="mt-1 text-sm text-slate-300">{sla.availability}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="crear-ticket" className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28" aria-labelledby="ticket-form-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.formKicker}</p>
              <h2 id="ticket-form-title" className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.formTitle}</h2>
              <p className="mt-6 max-w-xl leading-7 text-slate-600 dark:text-slate-300">{t.formIntro}</p>
            </div>
            <form className="border border-slate-300 bg-white p-6 dark:border-white/15 dark:bg-[#0d100f] sm:p-8" aria-label={t.ticketInfo}>
              <h3 className="text-2xl font-semibold">{t.ticketInfo}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.ticketInfoHelp}</p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div><label htmlFor="ticket-name" className="mb-2 block text-sm font-medium">{t.fullName} *</label><input id="ticket-name" name="name" type="text" required autoComplete="name" className={inputClass} placeholder={t.fullNamePlaceholder} /></div>
                <div><label htmlFor="ticket-email" className="mb-2 block text-sm font-medium">{t.email} *</label><input id="ticket-email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder={t.emailPlaceholder} /></div>
                <div><label htmlFor="ticket-phone" className="mb-2 block text-sm font-medium">{t.phone} *</label><input id="ticket-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} placeholder="+57 300 123 4567" /></div>
                <div><label htmlFor="ticket-organization" className="mb-2 block text-sm font-medium">{t.organization}</label><input id="ticket-organization" name="organization" type="text" autoComplete="organization" className={inputClass} placeholder={t.organizationPlaceholder} /></div>
                <div><label htmlFor="ticket-service" className="mb-2 block text-sm font-medium">{t.serviceType} *</label><select id="ticket-service" name="service" required className={inputClass}><option value="">{t.selectType}</option>{t.serviceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div>
                <div><label htmlFor="ticket-priority" className="mb-2 block text-sm font-medium">{t.priority} *</label><select id="ticket-priority" name="priority" required className={inputClass}><option value="">{t.selectPriority}</option>{t.priorityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></div>
              </div>
              <div className="mt-5"><label htmlFor="ticket-subject" className="mb-2 block text-sm font-medium">{t.subject} *</label><input id="ticket-subject" name="subject" type="text" required className={inputClass} placeholder={t.subjectPlaceholder} /></div>
              <div className="mt-5"><label htmlFor="ticket-description" className="mb-2 block text-sm font-medium">{t.description} *</label><textarea id="ticket-description" name="description" rows={5} required className={inputClass} placeholder={t.descriptionPlaceholder} /></div>
              <div className="mt-5"><label htmlFor="ticket-files" className="mb-2 block text-sm font-medium">{t.attachments}</label><input id="ticket-files" name="files" type="file" multiple accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt" className={inputClass} aria-describedby="ticket-files-help" /><p id="ticket-files-help" className="mt-2 text-sm text-slate-500">{t.attachmentsHelp}</p></div>
              <div className="mt-6 flex items-start gap-3"><input type="checkbox" id="privacy-ticket" required className="mt-1 border-slate-300 text-orange-600 focus:ring-orange-500" /><label htmlFor="privacy-ticket" className="text-sm leading-6 text-slate-600 dark:text-slate-300">{t.privacy}</label></div>
              <Button type="submit" size="lg" className="mt-7 w-full rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400"><FileText className="mr-2 h-5 w-5" aria-hidden="true" />{t.createTicket}</Button>
            </form>
          </div>
        </Container>
      </section>

      <section id="consultar-ticket" className="bg-orange-500 py-16 text-[#080a09] lg:py-20" aria-labelledby="ticket-status-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em]">{t.statusKicker}</p><h2 id="ticket-status-title" className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.statusTitle}</h2><p className="mt-5 max-w-xl leading-7">{t.statusIntro}</p></div>
            <div className="border border-black/25 bg-[#f6f6f2] p-6">
              <label htmlFor="ticket-id" className="mb-2 block text-sm font-semibold">{t.ticketId}</label>
              <input id="ticket-id" type="text" value={ticketId} onChange={(event) => setTicketId(event.target.value)} className="w-full rounded-sm border border-black/25 bg-white p-3 text-black outline-none focus:border-black focus:ring-2 focus:ring-black/15" placeholder={t.ticketPlaceholder} />
              <Button className="mt-4 w-full rounded-sm bg-[#080a09] text-white hover:bg-black"><Search className="mr-2 h-4 w-4" aria-hidden="true" />{t.checkStatus}</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f2] py-20 dark:bg-[#080a09] lg:py-28" aria-labelledby="support-faq-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div><p className="font-mono text-xs uppercase tracking-[.2em] text-orange-600 dark:text-orange-400">{t.faqKicker}</p><h2 id="support-faq-title" className="mt-5 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.faqTitle}</h2></div>
            <p className="max-w-xl leading-7 text-slate-600 dark:text-slate-300 lg:justify-self-end">{t.faqIntro}</p>
          </div>
          <div className="mt-12 border-t border-slate-300 dark:border-white/15">
            {t.faqs.map((faq, index) => {
              const open = expandedFaq === index;
              const panelId = 'support-faq-panel-' + index;
              return (
                <div key={faq.question} className="border-b border-slate-300 dark:border-white/15">
                  <button type="button" className="flex w-full items-center justify-between gap-6 py-6 text-left" onClick={() => setExpandedFaq(open ? null : index)} aria-expanded={open} aria-controls={panelId}>
                    <span className="flex items-start gap-4"><span className="mt-1 font-mono text-xs text-orange-600 dark:text-orange-400">0{index + 1}</span><span className="text-lg font-semibold sm:text-xl">{faq.question}</span></span>
                    <ChevronDown className={'h-5 w-5 flex-none transition-transform ' + (open ? 'rotate-180 text-orange-500' : 'text-slate-500')} aria-hidden="true" />
                  </button>
                  {open && <div id={panelId} className="pb-7 pl-10 pr-10"><p className="max-w-3xl leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p></div>}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-[#0a0c0b] py-20 text-white lg:py-24" aria-labelledby="support-emergency-title">
        <Container>
          <div className="grid gap-8 border-l-4 border-orange-500 pl-6 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:pl-10">
            <div><h2 id="support-emergency-title" className="max-w-3xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{t.emergencyTitle}</h2><p className="mt-5 max-w-2xl leading-7 text-slate-300">{t.emergencyText}</p><div className="mt-5 flex items-center gap-2 text-sm text-slate-400"><Headphones className="h-5 w-5 text-orange-500" aria-hidden="true" />{t.emergencySla}</div></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button size="lg" className="rounded-sm bg-orange-500 text-[#080a09] hover:bg-orange-400"><a href="tel:+573209802552" className="flex items-center"><Phone className="mr-2 h-5 w-5" aria-hidden="true" />{t.emergencyCall}</a></Button>
              <Button size="lg" variant="outline" className="rounded-sm border-white/40 text-white hover:bg-white hover:text-black"><a href={whatsappHref} className="flex items-center"><MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />{t.emergencyWhatsapp}</a></Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
