import React from 'react';
import { ArrowRight, Phone, MessageCircle, Mail, CalendarDays } from 'lucide-react';
import { Button } from '../ui/button';
import { Container } from '../layout/Container';

type CTASectionProps = {
  title?: string;
  subtitle?: string;
  pitch?: string;
  phoneDisplay?: string;        // Cómo se muestra
  phoneHref?: string;           // Número para tel:
  whatsappNumber?: string;      // En formato internacional, sin + (p. ej., 573209802552)
  whatsappText?: string;        // Mensaje prellenado
  ctaHref?: string;             // URL del CTA principal
  ctaLabel?: string;            // Texto del CTA principal
  email?: string;               // Email de contacto
  scheduleHref?: string;        // Link de agenda (Calendly u otro)
  className?: string;
};

export const CTASection: React.FC<CTASectionProps> = ({
  title = '¿Empezamos?',
  subtitle = 'Cuéntanos tu reto y armamos el plan',
  pitch = 'Obtén una consultoría personalizada sin costo y descubre cómo la integración tecnológica puede transformar tu organización.',
  phoneDisplay = '+57 320 980 2552',
  phoneHref = '+573209802552',
  whatsappNumber = '573209802552',
  whatsappText = 'Hola Focus Ingeniería, quisiera más información sobre sus soluciones.',
  ctaHref = '/contacto',
  ctaLabel = 'Solicitar consultoría gratuita',
  email = 'contacto@focusingenieria.com',
  scheduleHref = '/contacto',
  className,
}) => {
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section
      className={[
        'relative overflow-hidden py-20',
        'bg-gradient-to-r from-cyan-600 to-green-600 dark:from-cyan-700 dark:to-green-700',
        'text-white',
        className || '',
      ].join(' ')}
      aria-labelledby="cta-title"
    >
      {/* Decoración sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 60% at 10% 10%, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 60%), radial-gradient(50% 50% at 90% 20%, rgba(255,255,255,.25) 0%, rgba(255,255,255,0) 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <Container>
        <div className="relative text-center">
          <h2 id="cta-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-xl lg:text-2xl mb-4/">{subtitle}</p>
          <p className="text-lg mb-12 opacity-90 max-w-3xl mx-auto">{pitch}</p>

          {/* Botones principales */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="bg-white text-cyan-700 hover:bg-slate-100 shadow-lg hover:shadow-xl group"
              asChild
            >
              <a href={ctaHref} aria-label={ctaLabel}>
                <span className="inline-flex items-center">
                  {ctaLabel}
                  <ArrowRight
                    className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-cyan-700 group"
              asChild
            >
              <a href={`tel:${phoneHref}`} aria-label="Llamar ahora">
                <span className="inline-flex items-center">
                  <Phone className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                  Llamar ahora
                </span>
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-700 group"
              asChild
            >
              <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp">
                <span className="inline-flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" aria-hidden="true" />
                  WhatsApp
                </span>
              </a>
            </Button>
          </div>

          {/* Métodos de contacto */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Card: Llamada */}
            <a
              href={`tel:${phoneHref}`}
              className={[
                'group rounded-2xl p-6 text-left',
                'bg-white/10 backdrop-blur-md ring-1 ring-white/20',
                'hover:bg-white/15 hover:ring-white/30 transition-all',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
              ].join(' ')}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold mb-1">Llamada directa</h3>
              <p className="opacity-95">{phoneDisplay}</p>
              <p className="text-sm opacity-80 mt-1">Lun - Vie: 8:00 AM - 6:00 PM</p>
              <span className="mt-3 inline-flex items-center text-sm opacity-90 group-hover:opacity-100">
                Llamar ahora
                <ArrowRight className="ml-1 h-4 w-4 translate-x-0 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </span>
            </a>

            {/* Card: WhatsApp */}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={[
                'group rounded-2xl p-6 text-left',
                'bg-white/10 backdrop-blur-md ring-1 ring-white/20',
                'hover:bg-white/15 hover:ring-white/30 transition-all',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
              ].join(' ')}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold mb-1">WhatsApp</h3>
              <p className="opacity-95">Respuesta inmediata</p>
              <p className="text-sm opacity-80 mt-1">Disponible 24/7</p>
              <span className="mt-3 inline-flex items-center text-sm opacity-90 group-hover:opacity-100">
                Escribir por WhatsApp
                <ArrowRight className="ml-1 h-4 w-4 translate-x-0 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </span>
            </a>

            {/* Card: Correo / Agenda */}
            <div
              className={[
                'rounded-2xl p-6',
                'bg-white/10 backdrop-blur-md ring-1 ring-white/20',
                'hover:bg-white/15 hover:ring-white/30 transition-all',
              ].join(' ')}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">Correo y agenda</h3>
              </div>

              <div className="space-y-2">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center underline-offset-2 hover:underline"
                  aria-label="Enviar correo"
                >
                  {email}
                </a>
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    className="bg-white text-cyan-700 hover:bg-slate-100"
                    asChild
                  >
                    <a href={scheduleHref} aria-label="Agendar una demo">
                      <CalendarDays className="h-4 w-4 mr-2" aria-hidden="true" />
                      Agendar demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Nota inferior */}
          <p className="mt-12 text-sm opacity-80">
            Atendemos Colombia y LATAM. Respuesta promedio &lt; 2&nbsp;min en horario laboral.
          </p>
        </div>
      </Container>
    </section>
  );
};
