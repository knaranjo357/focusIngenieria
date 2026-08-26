import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite, type Locale } from './site-context';
import { getSolutionSeoEntry } from '../data/seo-solutions';

export const SITE_URL = 'https://focusingenieria.com';

type SeoEntry = {
  title: string;
  description: string;
  section?: string;
};

const seoContent: Record<Locale, Record<string, SeoEntry>> = {
  es: {
    '/': {
      title: 'Focus Ingeniería | Seguridad y Ciudades Inteligentes',
      description: 'Focus Ingeniería integra videovigilancia, control de acceso, fibra óptica, ciudades inteligentes, software, ciberseguridad y centros de comando en Colombia.',
    },
    '/servicios': {
      title: 'Soluciones Tecnológicas en Colombia | Focus Ingeniería',
      description: 'Seguridad electrónica, telecomunicaciones, ciudades inteligentes, software a medida, ciberseguridad y sistemas no tripulados para operaciones críticas.',
      section: 'Servicios',
    },
    '/servicios/sac': {
      title: 'Videovigilancia y Seguridad Electrónica | Focus SAC',
      description: 'Diseño e integración de CCTV IP, centros de comando C4, control de acceso, detección de incendios y seguridad perimetral para municipios y empresas.',
      section: 'Smart Security',
    },
    '/servicios/met': {
      title: 'Ciudades Inteligentes y Fibra Óptica | Focus MET',
      description: 'Infraestructura de telecomunicaciones, redes de fibra óptica, zonas WiFi públicas, semaforización y alumbrado público inteligente en Colombia.',
      section: 'City Solutions',
    },
    '/servicios/siac': {
      title: 'Software, IA y Ciberseguridad SOC | Focus SIAC',
      description: 'Desarrollo de software a medida, analítica con inteligencia artificial, integración de sistemas, servicios cloud y centro de operaciones SOC 24/7.',
      section: 'Smart Innovation',
    },
    '/servicios/uas': {
      title: 'Drones e Inspección de Infraestructura | Focus UAS',
      description: 'Operaciones de drones, inspección termográfica radiométrica, fotogrametría LiDAR y sistemas antidrones C-UAS para infraestructura crítica en Colombia.',
      section: 'SkyGuard',
    },
    '/soluciones': {
      title: 'Directorio de Soluciones de Ingeniería | Focus',
      description: 'Catálogo técnico de 16 soluciones integrales en seguridad electrónica, conectividad de ciudades, software a la medida y sistemas de drones en Colombia.',
      section: 'Soluciones',
    },
    '/proyectos': {
      title: 'Proyectos de Seguridad y Ciudades Inteligentes | Focus',
      description: 'Casos de éxito en videovigilancia urbana, conectividad, movilidad, software e infraestructura tecnológica de misión crítica en Colombia.',
      section: 'Proyectos',
    },
    '/nosotros': {
      title: 'Empresa Integradora de Tecnología | Focus Ingeniería',
      description: 'Más de 22 años diseñando e implementando tecnología para ciudades, empresas e infraestructuras críticas desde Bucaramanga hacia toda Colombia.',
      section: 'Compañía',
    },
    '/noticias': {
      title: 'Noticias de Innovación y Tecnología | Focus Ingeniería',
      description: 'Actualidad sobre seguridad electrónica, ciudades inteligentes, conectividad territorial, ciberseguridad y proyectos de Focus Ingeniería.',
      section: 'Noticias',
    },
    '/empleo': {
      title: 'Trabaje con Nosotros | Empleo en Focus Ingeniería',
      description: 'Oportunidades profesionales para construir proyectos de seguridad, conectividad, software e infraestructura tecnológica con impacto real.',
      section: 'Talento',
    },
    '/posventa': {
      title: 'Soporte Técnico y Mantenimiento | Focus Ingeniería',
      description: 'Mantenimiento preventivo y correctivo, mesa de ayuda, soporte especializado y continuidad operativa para plataformas y sistemas tecnológicos.',
      section: 'Posventa',
    },
    '/contacto': {
      title: 'Contacto y Consultoría Tecnológica | Focus Ingeniería',
      description: 'Hable con especialistas en seguridad, conectividad, software, ciberseguridad y drones. Atención desde Bucaramanga para toda Colombia.',
      section: 'Contacto',
    },
  },
  en: {
    '/': {
      title: 'Focus Ingeniería | Security and Smart Cities',
      description: 'Focus Ingeniería integrates video surveillance, access control, fiber optics, smart cities, custom software, cybersecurity and command centers in Colombia.',
    },
    '/servicios': {
      title: 'Integrated Technology Solutions in Colombia | Focus',
      description: 'Explore electronic security, telecommunications, smart mobility, custom software, cloud, AI, cybersecurity and unmanned aerial systems.',
      section: 'Services',
    },
    '/servicios/sac': {
      title: 'Video Surveillance & Electronic Security | Focus SAC',
      description: 'Engineering and integration of AI CCTV, command centers, biometric access control, fire detection and perimeter protection in Colombia.',
      section: 'Smart Security',
    },
    '/servicios/met': {
      title: 'Smart Cities, Fiber Optics & Mobility | Focus MET',
      description: 'Telecommunications infrastructure, public WiFi networks, smart traffic control, efficient public lighting and energy systems for connected territories.',
      section: 'City Solutions',
    },
    '/servicios/siac': {
      title: 'Custom Software, AI & Cybersecurity | Focus SIAC',
      description: 'Custom software engineering, automation, data analytics, artificial intelligence, cloud services and 24/7 SOC cybersecurity operations.',
      section: 'Smart Innovation',
    },
    '/servicios/uas': {
      title: 'Drones & Infrastructure Inspection | Focus UAS',
      description: 'UAS operations, aerial inspection, LiDAR photogrammetry, radiometric thermography and counter-drone C-UAS systems for critical infrastructure.',
      section: 'SkyGuard',
    },
    '/soluciones': {
      title: 'Engineering Solutions Directory | Focus Ingeniería',
      description: 'Comprehensive technical directory of 16 specialized solutions covering electronic security, municipal connectivity, software and UAS drones.',
      section: 'Solutions',
    },
    '/proyectos': {
      title: 'Security and Smart City Projects | Focus Colombia',
      description: 'Proven success stories in urban video surveillance, connectivity, smart mobility, custom software and technology infrastructure across Colombia.',
      section: 'Projects',
    },
    '/nosotros': {
      title: 'Systems Integrator Company in Colombia | Focus',
      description: 'More than 22 years engineering and deploying technology for cities, enterprises and critical infrastructure from Bucaramanga across Colombia.',
      section: 'Company',
    },
    '/noticias': {
      title: 'Innovation & Technology Insights | Focus Ingeniería',
      description: 'Updates on electronic security, smart cities, territorial connectivity, digital transformation and engineering projects by Focus Ingeniería.',
      section: 'Insights',
    },
    '/empleo': {
      title: 'Careers at Focus Ingeniería | Tech Jobs in Colombia',
      description: 'Professional opportunities to build high-impact security, connectivity, software and technology infrastructure projects in Colombia.',
      section: 'Careers',
    },
    '/posventa': {
      title: 'Technical Support & Lifecycle Services | Focus',
      description: 'Preventive and corrective maintenance, 24/7 service desk, expert support and operational continuity for critical technology solutions.',
      section: 'Support',
    },
    '/contacto': {
      title: 'Contact Technology Consultants | Focus Colombia',
      description: 'Connect with specialists in security, connectivity, software, cybersecurity and drones. Serving clients across Colombia and Latin America.',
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
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Focus Ingeniería S.A.S.',
    alternateName: 'Focus Ingeniería',
    url: SITE_URL,
    logo: `${SITE_URL}/media/focus-logo-dark.png`,
    image: `${SITE_URL}/media/hero-projects.webp`,
    foundingDate: '2003',
    email: 'contacto@focusingenieria.com',
    telephone: '+57-320-980-2552',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 21 No. 18-16, Alarcón',
      addressLocality: 'Bucaramanga',
      addressRegion: 'Santander',
      postalCode: '680001',
      addressCountry: 'CO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 7.12539,
      longitude: -73.1198,
    },
    areaServed: [
      { '@type': 'Country', name: 'Colombia' },
      { '@type': 'AdministrativeArea', name: 'Santander' },
      { '@type': 'City', name: 'Bucaramanga' },
      { '@type': 'City', name: 'Bogotá' },
      { '@type': 'City', name: 'Medellín' },
      { '@type': 'City', name: 'Cali' },
      { '@type': 'City', name: 'Barranquilla' },
    ],
    knowsAbout: [
      'Videovigilancia urbana',
      'CCTV IP',
      'Centros de comando y control C4',
      'Control de acceso biométrico',
      'Redes de fibra óptica',
      'Zonas WiFi públicas',
      'Alumbrado público inteligente',
      'Semaforización inteligente',
      'Desarrollo de software a la medida',
      'Ciberseguridad y SOC 24/7',
      'Inspección con drones',
      'Sistemas antidrones C-UAS',
      'Topografía LiDAR y termografía aérea',
    ],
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
    
    // Check if it's a dynamic solution route /soluciones/:slug
    let solutionEntry: SeoEntry | undefined;
    if (pathname.startsWith('/soluciones/')) {
      const slug = pathname.replace('/soluciones/', '');
      const dynamicData = getSolutionSeoEntry(slug, locale);
      if (dynamicData) {
        solutionEntry = {
          title: dynamicData.title,
          description: dynamicData.description,
          section: dynamicData.section,
        };
      }
    }

    const routeEntry = solutionEntry || seoContent[locale][pathname];
    const entry = routeEntry || {
      title: locale === 'es' ? 'Focus Ingeniería | Integración Tecnológica' : 'Focus Ingeniería | Technology Integration',
      description: locale === 'es'
        ? 'Soluciones integrales de seguridad, conectividad, innovación digital y sistemas aéreos no tripulados en Colombia.'
        : 'Integrated security, connectivity, digital innovation and unmanned aerial systems solutions in Colombia.',
    };
    
    const localizedPath = locale === 'en' ? `/en${pathname === '/' ? '' : pathname}` : pathname;
    const canonicalUrl = `${SITE_URL}${localizedPath}`;
    const spanishUrl = `${SITE_URL}${pathname}`;
    const englishUrl = `${SITE_URL}/en${pathname === '/' ? '' : pathname}`;
    const imageUrl = `${SITE_URL}/media/hero-projects.webp`;

    document.title = entry.title;
    document.documentElement.lang = locale === 'es' ? 'es-CO' : 'en';
    upsertMeta('meta[name="description"]', { name: 'description', content: entry.description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' });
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
