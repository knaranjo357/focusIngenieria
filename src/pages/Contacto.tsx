import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, User, Building, ArrowRight } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Container } from '../components/layout/Container';

/* ------------------------- Data ------------------------- */
const contactMethods = [
  {
    icon: Phone,
    title: 'Llamada Directa',
    description: 'Habla directamente con nuestros asesores',
    contact: '+57 320-980-2552',
    availability: 'Lun - Vie: 8:00 AM - 6:00 PM',
    action: 'tel:+573209802552',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Business',
    description: 'Respuesta inmediata por chat',
    contact: 'Chat disponible',
    availability: 'Disponible 24/7',
    action:
      'https://wa.me/573209802552?text=Hola%20Focus%20Ingenier%C3%ADa%2C%20quisiera%20hablar%20sobre%20un%20proyecto.',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: Calendar,
    title: 'Reunión Virtual',
    description: 'Agenda una presentación personalizada',
    contact: 'Agenda con nuestro equipo',
    availability: 'Horarios flexibles',
    action: 'https://wa.me/573209802552?text=Hola%20Focus%20Ingenier%C3%ADa%2C%20quiero%20agendar%20una%20reuni%C3%B3n.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Mail,
    title: 'Email Corporativo',
    description: 'Consultas detalladas por correo',
    contact: 'contacto@focusingenieria.com',
    availability: 'Respuesta en 24 horas',
    action: 'mailto:contacto@focusingenieria.com?subject=Consulta%20desde%20la%20web',
    color: 'from-orange-500 to-rose-500',
  },
] as const;

const departments = [
  {
    name: 'Ventas y Proyectos',
    email: 'contacto@focusingenieria.com',
    description: 'Cotizaciones, propuestas comerciales y nuevos proyectos',
  },
  {
    name: 'Soporte Técnico',
    email: 'contacto@focusingenieria.com',
    description: 'Incidencias, mantenimiento y soporte posventa',
  },
  {
    name: 'Compras y Proveedores',
    email: 'contacto@focusingenieria.com',
    description: 'Proveedores, alianzas estratégicas y procurement',
  },
  {
    name: 'Recursos Humanos',
    email: 'contacto@focusingenieria.com',
    description: 'Vacantes, selección y gestión de talento',
  },
];

/* ------------------------- Small UI helpers ------------------------- */
function GradientCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-cyan-500/40 via-transparent to-emerald-500/40 blur group-hover:opacity-100 opacity-60 transition-opacity" />
      <Card className="relative rounded-2xl border-slate-200/70 dark:border-slate-800/70 backdrop-blur bg-white/70 dark:bg-slate-900/60">
        {children}
      </Card>
    </div>
  );
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
      {children}
    </label>
  );
}

/* ------------------------- Page ------------------------- */
export const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    organizacion: '',
    cargo: '',
    interes: '',
    mensaje: '',
    privacidad: false,
    honey: '', // honeypot
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const disabled = status === 'sending';

  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(formData.email), [formData.email]);
  const phoneValid = useMemo(() => /^\+?\d[\d\s-]{7,}$/.test(formData.telefono), [formData.telefono]);
  const canSubmit =
    emailValid &&
    phoneValid &&
    !!formData.nombre &&
    !!formData.organizacion &&
    !!formData.interes &&
    !!formData.mensaje &&
    formData.privacidad &&
    !formData.honey;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const subject = 'Consulta web · ' + formData.interes + ' · ' + formData.organizacion;
    const body = [
      'Nombre: ' + formData.nombre,
      'Email: ' + formData.email,
      'Teléfono: ' + formData.telefono,
      'Organización: ' + formData.organizacion,
      'Cargo: ' + (formData.cargo || 'No indicado'),
      'Área de interés: ' + formData.interes,
      '',
      formData.mensaje,
    ].join('\n');

    setStatus('sending');
    window.location.href =
      'mailto:contacto@focusingenieria.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('ok');
  };

  /* --------- JSON-LD (SEO) --------- */
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Focus Ingeniería',
    url: 'https://focusingenieria.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 21 No. 18 - 16, Barrio Alarcón',
      addressLocality: 'Bucaramanga',
      addressRegion: 'Santander',
      addressCountry: 'CO',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+57-320-980-2552',
        contactType: 'customer service',
        availableLanguage: ['es'],
      },
    ],
  };

  return (
    <div className="min-h-screen pt-16 relative">
      {/* Background flair */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(40rem_30rem_at_20%_-10%,rgba(34,211,238,0.18),transparent),radial-gradient(35rem_30rem_at_90%_10%,rgba(16,185,129,0.18),transparent)]"
      />

      {/* SEO Meta Tags (si usas Next.js coloca esto en <Head>) */}
      <title>Contacto - Hablemos de tu proyecto | Focus Ingeniería</title>
      <meta
        name="description"
        content="Contáctanos para una consultoría personalizada. Teléfono, WhatsApp, email y oficina en Bucaramanga. Transformemos juntos tu reto tecnológico."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <VideoHero
        videoSrc="https://files.edgestore.dev/sample/hero.mp4"
        posterSrc="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
        title="Hablemos de tu proyecto"
        subtitle="Consultoría personalizada sin costo. Cuéntanos tu reto y diseñemos juntos la solución perfecta"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100" aria-label="Ir al formulario de contacto">
            <a href="#contacto" className="flex items-center">
              Iniciar conversación <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-slate-900"
            aria-label="Llamar ahora a Focus Ingeniería"
          >
            <a href="tel:+573209802552" className="flex items-center">
              <Phone className="mr-2 h-5 w-5" />
              Llamar ahora
            </a>
          </Button>
        </div>
      </VideoHero>

      {/* Métodos de contacto */}
      <section id="contacto" className="py-20 bg-white/50 dark:bg-slate-900/50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-4">
              Múltiples Formas de Contactarnos
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Elige el canal que más te convenga para iniciar la conversación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((m, i) => {
              const Icon = m.icon;
              return (
                <GradientCard key={i} className="hover:-translate-y-0.5 transition-transform">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div
                        className={`p-4 rounded-2xl bg-gradient-to-br ${m.color} ring-1 ring-white/40 dark:ring-black/30 shadow-md shadow-black/10`}
                        aria-hidden
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-xl text-slate-900 dark:text-slate-100">{m.title}</CardTitle>
                    <CardDescription className="text-base">{m.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">{m.contact}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{m.availability}</p>
                    </div>
                    <Button className="w-full" asChild>
                      <a href={m.action} target={m.action.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        Contactar
                      </a>
                    </Button>
                  </CardContent>
                </GradientCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Formulario + Info */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-3">Cuéntanos tu Reto</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Completa el formulario y nuestro equipo te contactará en menos de 24 horas con una propuesta
                personalizada.
              </p>

              <GradientCard>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-describedby="form-status">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="honey"
                      value={formData.honey}
                      onChange={handleInputChange}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <FieldLabel htmlFor="nombre">Nombre completo *</FieldLabel>
                        <input
                          id="nombre"
                          type="text"
                          name="nombre"
                          required
                          autoComplete="name"
                          value={formData.nombre}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          placeholder="Tu nombre completo"
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="email">Email corporativo *</FieldLabel>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full p-3 rounded-xl border ${
                            emailValid ? 'border-slate-300 dark:border-slate-700' : 'border-rose-400'
                          } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                          placeholder="tu@empresa.com"
                          aria-invalid={!emailValid}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <FieldLabel htmlFor="telefono">Teléfono *</FieldLabel>
                        <input
                          id="telefono"
                          type="tel"
                          name="telefono"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          value={formData.telefono}
                          onChange={handleInputChange}
                          className={`w-full p-3 rounded-xl border ${
                            phoneValid ? 'border-slate-300 dark:border-slate-700' : 'border-rose-400'
                          } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                          placeholder="+57 300 123 4567"
                          aria-invalid={!phoneValid}
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="organizacion">Organización *</FieldLabel>
                        <input
                          id="organizacion"
                          type="text"
                          name="organizacion"
                          required
                          autoComplete="organization"
                          value={formData.organizacion}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          placeholder="Nombre de tu organización"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <FieldLabel htmlFor="cargo">Cargo</FieldLabel>
                        <input
                          id="cargo"
                          type="text"
                          name="cargo"
                          autoComplete="organization-title"
                          value={formData.cargo}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          placeholder="Tu cargo o posición"
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="interes">Área de interés *</FieldLabel>
                        <select
                          id="interes"
                          name="interes"
                          required
                          value={formData.interes}
                          onChange={handleInputChange}
                          className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                          <option value="">Selecciona un área</option>
                          <option value="sac">SAC - Smart Security</option>
                          <option value="met">MET - City Solutions</option>
                          <option value="siac">SIAC - Smart Innovation</option>
                          <option value="uas">UAS - SkyGuard</option>
                          <option value="integracion">Integración Completa</option>
                          <option value="consultoria">Consultoría Técnica</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <FieldLabel htmlFor="mensaje">Cuéntanos tu reto *</FieldLabel>
                      <textarea
                        id="mensaje"
                        name="mensaje"
                        required
                        rows={5}
                        value={formData.mensaje}
                        onChange={handleInputChange}
                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="Describe tu proyecto, reto tecnológico o necesidad específica. Entre más detalles, mejor podremos ayudarte..."
                      />
                    </div>

                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="privacidad"
                        name="privacidad"
                        required
                        checked={formData.privacidad}
                        onChange={handleInputChange}
                        className="mt-1 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                      />
                      <label htmlFor="privacidad" className="text-sm text-slate-600 dark:text-slate-400">
                        Autorizo el tratamiento de mis datos para que Focus Ingeniería responda esta consulta y me envíe información técnica relacionada.
                      </label>
                    </div>

                    <div id="form-status" className="min-h-[1.75rem] text-sm">
                      {status === 'ok' && (
                        <p className="text-emerald-600 dark:text-emerald-400">Se abrió tu cliente de correo. Revisa y envía el mensaje para contactarnos.</p>
                      )}
                      {status === 'error' && (
                        <p className="text-rose-600 dark:text-rose-400">Algo salió mal. Intenta de nuevo.</p>
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={!canSubmit || disabled}>
                      <Send className="mr-2 h-5 w-5" />
                      {status === 'sending' ? 'Enviando…' : 'Preparar correo'}
                    </Button>
                  </form>
                </CardContent>
              </GradientCard>
            </div>

            {/* Info de la empresa */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">Información de Contacto</h3>

              {/* Sede */}
              <GradientCard className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-5 w-5 mr-2 text-cyan-500" />
                    Sede Principal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-slate-400 mt-1" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">Dirección</p>
                        <p className="text-slate-600 dark:text-slate-400">
                          Calle 21 No. 18 - 16, Barrio Alarcón
                          <br />
                          Bucaramanga, Santander, Colombia
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-slate-400 mt-1" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">Teléfono</p>
                        <a className="text-slate-600 dark:text-slate-400 hover:underline" href="tel:+573209802552">
                          +57 320-980-2552
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-slate-400 mt-1" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">Horario de Atención</p>
                        <p className="text-slate-600 dark:text-slate-400">
                          Lunes a Viernes: 8:00 AM - 6:00 PM
                          <br />
                          Sábados: 8:00 AM - 12:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </GradientCard>

              {/* Departamentos */}
              <GradientCard>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="h-5 w-5 mr-2 text-cyan-500" />
                    Contacto por Departamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.map((d, i) => (
                      <div
                        key={i}
                        className="pb-4 last:pb-0 border-b border-slate-200 dark:border-slate-800 last:border-none"
                      >
                        <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-1">{d.name}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{d.description}</p>
                        <a
                          href={`mailto:${d.email}?subject=Consulta%20${encodeURIComponent(d.name)}&utm_source=web&utm_medium=department`}
                          className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline"
                        >
                          {d.email}
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </GradientCard>
            </div>
          </div>
        </Container>
      </section>

    

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-700 dark:to-emerald-700">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">¿Listo para Transformar tu Organización?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Agenda una consultoría gratuita y descubre cómo la tecnología puede elevar tu operación al siguiente nivel.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-white text-cyan-700 hover:bg-slate-100" asChild>
                <a
                  href="https://wa.me/573209802552?text=Hola%20Focus%20Ingenier%C3%ADa%2C%20me%20gustar%C3%ADa%20agendar%20una%20asesor%C3%ADa."
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Abrir WhatsApp para contacto inmediato"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Inmediato
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-cyan-700" asChild>
                <a href="tel:+573209802552" aria-label="Llamar ahora a Focus Ingeniería">
                  <Phone className="mr-2 h-5 w-5" />
                  Llamar Ahora
                </a>
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <User className="h-5 w-5 mr-2" aria-hidden />
              <span className="text-sm opacity-80">Consultoría personalizada sin costo • Respuesta en 24 horas</span>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
