import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite, type Locale } from './site-context';

export const SITE_URL = 'https://focusingenieria.com';

type SeoEntry = {
  title: string;
  description: string;
  section?: string;
};

const seoContent: Record<Locale, Record<string, SeoEntry>> = {
  es: {
    '/': {
      title: 'Focus Ingeniería | Seguridad, conectividad y ciudades inteligentes',
      description: 'Integramos videovigilancia, control de acceso, fibra óptica, ciudades inteligentes, software, ciberseguridad, drones y centros de comando en Colombia.',
    },
    '/servicios': {
      title: 'Soluciones tecnológicas integrales en Colombia | Focus Ingeniería',
      description: 'Conozca nuestras soluciones de seguridad electrónica, telecomunicaciones, movilidad inteligente, software, nube, IA, ciberseguridad y sistemas aéreos.',
      section: 'Servicios',
    },
    '/servicios/sac': {
      title: 'Videovigilancia, control de acceso y seguridad electrónica | Focus',
      description: 'Diseño e integración de CCTV con analítica, centros de comando, control de acceso, detección de incendios y seguridad perimetral en Colombia.',
      section: 'Smart Security',
    },
    '/servicios/met': {
      title: 'Ciudades inteligentes, fibra óptica y movilidad | Focus Ingeniería',
      description: 'Infraestructura de telecomunicaciones, zonas WiFi, tráfico inteligente, alumbrado eficiente y energía para territorios conectados.',
      section: 'City Solutions',
    },
    '/servicios/siac': {
      title: 'Software, nube, inteligencia artificial y ciberseguridad | Focus',
      description: 'Desarrollo de software, automatización, analítica, IA, servicios cloud y ciberseguridad para transformar operaciones críticas.',
      section: 'Smart Innovation',
    },
    '/servicios/uas': {
      title: 'Drones, inspección aérea y sistemas antidrones | Focus Ingeniería',
      description: 'Operaciones UAS, inspección con drones, levantamientos, monitoreo y soluciones antidrones para infraestructura crítica.',
      section: 'SkyGuard',
    },
    '/proyectos': {
      title: 'Proyectos de seguridad y ciudades inteligentes | Focus Ingeniería',
      description: 'Casos de éxito en videovigilancia urbana, conectividad, movilidad, software e infraestructura tecnológica en Colombia.',
      section: 'Proyectos',
    },
    '/nosotros': {
      title: 'Empresa integradora de tecnología en Colombia | Focus Ingeniería',
      description: 'Más de 22 años diseñando e implementando tecnología para ciudades, empresas e infraestructuras críticas desde Bucaramanga, Colombia.',
      section: 'Compañía',
    },
    '/noticias': {
      title: 'Noticias de innovación y tecnología | Focus Ingeniería',
      description: 'Actualidad sobre seguridad electrónica, ciudades inteligentes, conectividad, transformación digital y proyectos de Focus Ingeniería.',
      section: 'Noticias',
    },
    '/empleo': {
      title: 'Trabaje con nosotros | Empleo en Focus Ingeniería',
      description: 'Oportunidades profesionales para construir proyectos de seguridad, conectividad, software e infraestructura tecnológica con impacto real.',
      section: 'Talento',
    },
    '/posventa': {
      title: 'Soporte técnico y mantenimiento posventa | Focus Ingeniería',
      description: 'Mantenimiento preventivo y correctivo, mesa de ayuda, soporte especializado y continuidad operativa para soluciones tecnológicas.',
      section: 'Posventa',
    },
    '/contacto': {
      title: 'Contacto y consultoría tecnológica | Focus Ingeniería Colombia',
      description: 'Hable con especialistas en seguridad, conectividad, software, ciberseguridad y drones. Atención desde Bucaramanga para Colombia y Latinoamérica.',
      section: 'Contacto',
    },
  },
  en: {
    '/': {
      title: 'Focus Ingeniería | Security, connectivity and smart cities',
      description: 'We integrate video surveillance, access control, fiber optics, smart cities, software, cybersecurity, drones and command centers across Colombia.',
    },
    '/servicios': {
      title: 'Integrated technology solutions in Colombia | Focus Ingeniería',
      description: 'Explore electronic security, telecommunications, smart mobility, software, cloud, AI, cybersecurity and unmanned systems solutions.',
      section: 'Services',
    },
    '/servicios/sac': {
      title: 'Video surveillance, access control and electronic security | Focus',
      description: 'Engineering and integration of AI-enabled CCTV, command centers, access control, fire detection and perimeter protection in Colombia.',
      section: 'Smart Security',
    },
    '/servicios/met': {
      title: 'Smart cities, fiber optics and intelligent mobility | Focus',
      description: 'Telecommunications infrastructure, public WiFi, smart traffic, efficient lighting and energy systems for connected territories.',
      section: 'City Solutions',
    },
    '/servicios/siac': {
      title: 'Software, cloud, artificial intelligence and cybersecurity | Focus',
      description: 'Custom software, automation, analytics, AI, cloud services and cybersecurity for mission-critical operations.',
      section: 'Smart Innovation',
    },
    '/servicios/uas': {
      title: 'Drones, aerial inspection and counter-UAS systems | Focus',
      description: 'UAS operations, drone inspections, surveying, monitoring and counter-drone solutions for critical infrastructure.',
      section: 'SkyGuard',
    },
    '/proyectos': {
      title: 'Security and smart city projects in Colombia | Focus Ingeniería',
      description: 'Success stories in urban video surveillance, connectivity, mobility, software and technology infrastructure across Colombia.',
      section: 'Projects',
    },
    '/nosotros': {
      title: 'Technology systems integrator in Colombia | Focus Ingeniería',
      description: 'More than 22 years designing and deploying technology for cities, companies and critical infrastructure from Colombia.',
      section: 'Company',
    },
    '/noticias': {
      title: 'Innovation and technology news | Focus Ingeniería',
      description: 'Updates on electronic security, smart cities, connectivity, digital transformation and Focus Ingeniería projects.',
      section: 'Insights',
    },
    '/empleo': {
      title: 'Careers at Focus Ingeniería | Technology jobs in Colombia',
      description: 'Professional opportunities to build high-impact security, connectivity, software and technology infrastructure projects.',
      section: 'Careers',
    },
    '/posventa': {
      title: 'Technical support and lifecycle services | Focus Ingeniería',
      description: 'Preventive and corrective maintenance, service desk, expert support and operational continuity for technology solutions.',
      section: 'Support',
    },
    '/contacto': {
      title: 'Contact our technology consultants | Focus Ingeniería',
      description: 'Talk to specialists in security, connectivity, software, cybersecurity and drones. Serving Colombia and Latin America.',
      section: 'Contact',
    },
  },
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => element?.setAttribute(name, value));
}

function upsertLink(id: string, rel: string, href: string, hreflang?: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[data-focus-seo="${id}"]`);
  if (!element) {
    element = document.createElement('link');
    element.dataset.focusSeo = id;
    document.head.appendChild(element);
  }
  element.rel = rel;
  element.href = href;
  if (hreflang) element.hreflang = hreflang;
}

function getStructuredData(entry: SeoEntry, locale: Locale, canonicalUrl: string, pathname: string) {
  const language = locale === 'es' ? 'es-CO' : 'en';
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Focus Ingeniería S.A.S.',
    alternateName: 'Focus Ingeniería',
    url: SITE_URL,
    logo: `${SITE_URL}/media/focus-logo-dark.png`,
    foundingDate: '2003',
    email: 'contacto@focusingenieria.com',
    telephone: '+57-320-980-2552',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 21 No. 18-16, Alarcón',
      addressLocality: 'Bucaramanga',
      addressRegion: 'Santander',
      addressCountry: 'CO',
    },
    areaServed: ['Colombia', 'Latin America'],
  };

  const graph: Record<string, unknown>[] = [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Focus Ingeniería',
      alternateName: 'Focus',
      inLanguage: language,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: entry.title,
      description: entry.description,
      inLanguage: language,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
  ];

  if (pathname !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: locale === 'es' ? 'Inicio' : 'Home', item: locale === 'es' ? SITE_URL : `${SITE_URL}/en` },
        { '@type': 'ListItem', position: 2, name: entry.section || entry.title, item: canonicalUrl },
      ],
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function SeoManager() {
  const location = useLocation();
  const { locale } = useSite();

  useEffect(() => {
    const pathname = location.pathname === '' ? '/' : location.pathname.replace(/\/$/, '') || '/';
    const routeEntry = seoContent[locale][pathname];
    const entry = routeEntry || {
      title: locale === 'es' ? 'Focus Ingeniería | Integración tecnológica' : 'Focus Ingeniería | Technology integration',
      description: locale === 'es'
        ? 'Soluciones integrales de seguridad, conectividad, innovación digital y sistemas aéreos en Colombia.'
        : 'Integrated security, connectivity, digital innovation and unmanned systems solutions in Colombia.',
    };
    const localizedPath = locale === 'en' ? `/en${pathname === '/' ? '' : pathname}` : pathname;
    const canonicalUrl = `${SITE_URL}${localizedPath}`;
    const spanishUrl = `${SITE_URL}${pathname}`;
    const englishUrl = `${SITE_URL}/en${pathname === '/' ? '' : pathname}`;
    const imageUrl = `${SITE_URL}/media/hero-projects.webp`;

    document.title = entry.title;
    document.documentElement.lang = locale === 'es' ? 'es-CO' : 'en';
    upsertMeta('meta[name="description"]', { name: 'description', content: entry.description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: routeEntry ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow' });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Focus Ingeniería' });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: locale === 'es' ? 'es_CO' : 'en_US' });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: entry.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: entry.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: locale === 'es' ? 'Proyectos tecnológicos de Focus Ingeniería' : 'Focus Ingeniería technology projects' });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: entry.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: entry.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });

    upsertLink('canonical', 'canonical', canonicalUrl);
    upsertLink('alternate-es', 'alternate', spanishUrl, 'es-CO');
    upsertLink('alternate-en', 'alternate', englishUrl, 'en');
    upsertLink('alternate-default', 'alternate', spanishUrl, 'x-default');

    let jsonLd = document.head.querySelector<HTMLScriptElement>('#focus-seo-jsonld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.id = 'focus-seo-jsonld';
      jsonLd.type = 'application/ld+json';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(getStructuredData(entry, locale, canonicalUrl, pathname));
  }, [locale, location.pathname]);

  return null;
}
