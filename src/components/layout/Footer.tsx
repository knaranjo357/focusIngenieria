import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../../lib/site-context';

const serviceLinks = [
  ['SAC · Smart Security', '/servicios/sac'],
  ['MET · City Solutions', '/servicios/met'],
  ['SIAC · Smart Innovation', '/servicios/siac'],
  ['UAS · SkyGuard', '/servicios/uas'],
  ['Directorio de Soluciones', '/soluciones'],
];

const featuredSolutions = [
  ['Videovigilancia Urbana', '/soluciones/videovigilancia-urbana'],
  ['Redes de Fibra Óptica', '/soluciones/redes-fibra-optica'],
  ['Zonas WiFi Públicas', '/soluciones/zonas-wifi-publicas'],
  ['Alumbrado Inteligente', '/soluciones/alumbrado-publico-inteligente'],
  ['Software a la Medida', '/soluciones/software-a-medida'],
  ['SOC Ciberseguridad', '/soluciones/soc-ciberseguridad'],
  ['Inspección con Drones', '/soluciones/inspeccion-infraestructura-drones'],
  ['Sistemas Antidrones', '/soluciones/deteccion-sistemas-antidrones'],
];

export const Footer = () => {
  const year = new Date().getFullYear();
  const { locale, theme } = useSite();
  const isSpanish = locale === 'es';
  const companyLinks = [
    [isSpanish ? 'Proyectos' : 'Projects', '/proyectos'],
    [isSpanish ? 'Nuestra compañía' : 'Company', '/nosotros'],
    [isSpanish ? 'Noticias' : 'Insights', '/noticias'],
    [isSpanish ? 'Trabaje con nosotros' : 'Careers', '/empleo'],
    [isSpanish ? 'Posventa' : 'Support', '/posventa'],
    [isSpanish ? 'Contacto' : 'Contact', '/contacto'],
  ];

  return (
    <footer className="site-footer">
      <div className="footer-coordinate" aria-hidden="true">END / DOCUMENT 00 — FOCUS INGENIERÍA S.A.S.</div>
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 border-b border-current/15 pb-14 lg:grid-cols-[1.2fr_.7fr_.7fr_.7fr] lg:pb-20">
          <div>
            <img
              src={theme === 'dark' ? '/media/focus-logo-light.png' : '/media/focus-logo-dark.png'}
              alt="Focus Ingeniería S.A.S. - Integrador de Tecnología en Colombia"
              className="h-14 w-[210px] object-contain object-left"
              width="210"
              height="56"
            />
            <h2 className="mt-8 max-w-xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {isSpanish ? 'Ingeniería que convierte tecnología en ' : 'Engineering that turns technology into '}
              <span className="text-orange-500">{isSpanish ? 'infraestructura de confianza.' : 'trusted infrastructure.'}</span>
            </h2>
            <Link to="/contacto" className="footer-project-link">
              {isSpanish ? 'Conversemos sobre su proyecto' : 'Let’s discuss your project'} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div>
            <p className="eyebrow mb-6">{isSpanish ? 'Unidades' : 'Units'}</p>
            <ul className="space-y-3.5 text-sm">
              {serviceLinks.map(([label, href]) => (
                <li key={href}>
                  <Link className="footer-link" to={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-6">{isSpanish ? 'Soluciones' : 'Solutions'}</p>
            <ul className="space-y-3.5 text-sm">
              {featuredSolutions.map(([label, href]) => (
                <li key={href}>
                  <Link className="footer-link" to={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-6">{isSpanish ? 'Compañía' : 'Company'}</p>
            <ul className="space-y-3.5 text-sm">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <Link className="footer-link" to={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-6 border-b border-current/15 py-10 text-sm md:grid-cols-3">
          <a href="https://maps.google.com/?q=Calle+21+18-16+Bucaramanga" target="_blank" rel="noreferrer" className="contact-row">
            <MapPin className="h-5 w-5 text-orange-400" /><span>Calle 21 No. 18–16, Alarcón<br />Bucaramanga, Santander, Colombia</span>
          </a>
          <a href="tel:+573209802552" className="contact-row"><Phone className="h-5 w-5 text-orange-400" /><span>+57 320 980 2552<br /><span className="text-slate-500">(607) 701 30 56</span></span></a>
          <a href="mailto:contacto@focusingenieria.com" className="contact-row"><Mail className="h-5 w-5 text-orange-500" /><span>contacto@focusingenieria.com<br /><span className="opacity-55">{isSpanish ? 'Respuesta en horario laboral' : 'Replies during business hours'}</span></span></a>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs opacity-55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Focus Ingeniería S.A.S. {isSpanish ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
          <p>{isSpanish ? 'Seguridad Electrónica · Telecomunicaciones · Software & Nube · Sistemas Aéreos' : 'Electronic Security · Telecommunications · Software & Cloud · Aerial Systems'}</p>
        </div>
      </div>
    </footer>
  );
};
