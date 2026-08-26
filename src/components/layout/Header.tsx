import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSite } from '../../lib/site-context';

const serviceUnits = [
  { code: '01 / SAC', name: 'Smart Security', href: '/servicios/sac', es: 'Seguridad, automatización y control', en: 'Security, automation and control' },
  { code: '02 / MET', name: 'City Solutions', href: '/servicios/met', es: 'Movilidad, conectividad y energía', en: 'Mobility, connectivity and energy' },
  { code: '03 / SIAC', name: 'Smart Innovation', href: '/servicios/siac', es: 'Software, nube, IA y ciberseguridad', en: 'Software, cloud, AI and cybersecurity' },
  { code: '04 / UAS', name: 'SkyGuard', href: '/servicios/uas', es: 'Drones y protección del espacio aéreo', en: 'Drones and airspace protection' },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, theme, toggleTheme } = useSite();
  const location = useLocation();
  const isSpanish = locale === 'es';

  const navItems = [
    { label: isSpanish ? 'Proyectos' : 'Projects', href: '/proyectos' },
    { label: isSpanish ? 'Compañía' : 'Company', href: '/nosotros' },
    { label: isSpanish ? 'Noticias' : 'Insights', href: '/noticias' },
    { label: isSpanish ? 'Posventa' : 'Support', href: '/posventa' },
  ];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      setServicesOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const languageControl = (mobile = false) => (
    <div className={`language-switch ${mobile ? 'language-switch--mobile' : ''}`} role="group" aria-label={isSpanish ? 'Seleccionar idioma' : 'Select language'}>
      <button type="button" onClick={() => setLocale('es')} aria-pressed={locale === 'es'}>ES</button>
      <span aria-hidden="true">/</span>
      <button type="button" onClick={() => setLocale('en')} aria-pressed={locale === 'en'}>EN</button>
    </div>
  );

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="header-rail" aria-hidden="true">
        <span>FOCUS / SYS.2003</span>
        <span>07°07'28.6&quot;N · 73°07'10.1&quot;W</span>
      </div>
      <nav className="header-main" aria-label={isSpanish ? 'Navegación principal' : 'Primary navigation'}>
        <Link to="/" className="brand-lockup" aria-label={isSpanish ? 'Focus Ingeniería, inicio' : 'Focus Ingeniería, home'}>
          <img src={theme === 'dark' ? '/media/focus-logo-light.png' : '/media/focus-logo-dark.png'} alt="Focus Ingeniería" />
        </Link>

        <div className="header-navigation">
          <div className="service-navigation" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button className={`nav-link ${location.pathname.startsWith('/servicios') ? 'nav-link--active' : ''}`} onClick={() => setServicesOpen((value) => !value)} aria-expanded={servicesOpen} aria-haspopup="true">
              {isSpanish ? 'Servicios' : 'Services'} <ChevronDown className={servicesOpen ? 'rotate-180' : ''} />
            </button>
            {servicesOpen && (
              <div className="service-mega-menu">
                <div className="service-mega-head"><span>{isSpanish ? 'Sistemas integrados' : 'Integrated systems'}</span><span>04 / 04</span></div>
                <div className="service-mega-grid">
                  {serviceUnits.map((service) => (
                    <Link key={service.href} to={service.href} className="service-mega-item">
                      <span className="service-mega-code">{service.code}</span><strong>{service.name}</strong><small>{isSpanish ? service.es : service.en}</small><ArrowUpRight />
                    </Link>
                  ))}
                </div>
                <Link to="/servicios" className="service-mega-all">{isSpanish ? 'Ver arquitectura completa' : 'View complete architecture'} <ArrowUpRight /></Link>
              </div>
            )}
          </div>
          {navItems.map((item) => <NavLink key={item.href} to={item.href} className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>{item.label}</NavLink>)}
        </div>

        <div className="header-actions">
          {languageControl()}
          <button type="button" onClick={toggleTheme} className="theme-switch" aria-label={theme === 'dark' ? (isSpanish ? 'Activar modo claro' : 'Use light mode') : (isSpanish ? 'Activar modo oscuro' : 'Use dark mode')}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <Link to="/contacto" className="header-cta">{isSpanish ? 'Iniciar proyecto' : 'Start a project'} <ArrowUpRight /></Link>
        </div>

        <button type="button" className="mobile-menu-trigger" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? (isSpanish ? 'Cerrar menú' : 'Close menu') : (isSpanish ? 'Abrir menú' : 'Open menu')}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu-panel">
          <div className="mobile-menu-status"><span>{isSpanish ? 'Navegación' : 'Navigation'}</span><span>{isSpanish ? 'Sistema activo' : 'System online'}</span></div>
          <div className="mobile-menu-links">
            <Link to="/servicios" className="mobile-nav-primary"><span>01</span><strong>{isSpanish ? 'Servicios' : 'Services'}</strong><small>04 units</small></Link>
            {serviceUnits.map((service) => <Link key={service.href} to={service.href} className="mobile-service-link"><span>{service.code}</span><strong>{service.name}</strong></Link>)}
            {navItems.map((item, index) => <Link key={item.href} to={item.href} className="mobile-nav-primary"><span>{String(index + 2).padStart(2, '0')}</span><strong>{item.label}</strong><ArrowUpRight /></Link>)}
          </div>
          <div className="mobile-menu-controls">
            {languageControl(true)}
            <button type="button" onClick={toggleTheme} className="mobile-theme-control">{theme === 'dark' ? <Sun /> : <Moon />}{theme === 'dark' ? (isSpanish ? 'Modo claro' : 'Light mode') : (isSpanish ? 'Modo oscuro' : 'Dark mode')}</button>
            <Link to="/contacto" className="header-cta">{isSpanish ? 'Iniciar proyecto' : 'Start a project'} <ArrowUpRight /></Link>
          </div>
        </div>
      )}
    </header>
  );
};
