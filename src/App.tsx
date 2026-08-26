import { lazy, Suspense, useEffect } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BrowserRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomeV2 } from './pages/HomeV2';
import { SeoManager } from './lib/seo';
import { SiteProvider, useSite } from './lib/site-context';
import './index.css';

const ServicesIndex = lazy(() => import('./pages/Servicios/Index').then((module) => ({ default: module.ServicesIndex })));
const SAC = lazy(() => import('./pages/Servicios/SAC').then((module) => ({ default: module.SAC })));
const MET = lazy(() => import('./pages/Servicios/MET').then((module) => ({ default: module.MET })));
const SIAC = lazy(() => import('./pages/Servicios/SIAC').then((module) => ({ default: module.SIAC })));
const UAS = lazy(() => import('./pages/Servicios/UAS').then((module) => ({ default: module.UAS })));
const ProyectosIndex = lazy(() => import('./pages/Proyectos/Index').then((module) => ({ default: module.ProyectosIndex })));
const Nosotros = lazy(() => import('./pages/Nosotros').then((module) => ({ default: module.Nosotros })));
const NoticiasIndex = lazy(() => import('./pages/Noticias/Index').then((module) => ({ default: module.NoticiasIndex })));
const Empleo = lazy(() => import('./pages/EmpleoV2').then((module) => ({ default: module.EmpleoV2 })));
const Posventa = lazy(() => import('./pages/Posventa').then((module) => ({ default: module.Posventa })));
const Contacto = lazy(() => import('./pages/ContactoV2').then((module) => ({ default: module.ContactoV2 })));
const SolucionesIndex = lazy(() => import('./pages/SolucionesIndex').then((module) => ({ default: module.SolucionesIndex })));
const SolutionLanding = lazy(() => import('./pages/SolutionLanding').then((module) => ({ default: module.SolutionLanding })));

const PageLoader = () => (
  <div className="page-loader">
    <div />
  </div>
);

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return <div className="page-content">{children}</div>;
};

const NotFound = () => {
  const { locale } = useSite();
  return (
    <section className="technical-empty-state">
      <div>
        <p className="eyebrow mb-5">Error 404</p>
        <h1>{locale === 'es' ? 'Esta coordenada no existe.' : 'This coordinate does not exist.'}</h1>
        <p>{locale === 'es' ? 'Regresemos al sistema principal para encontrar la solución correcta.' : 'Return to the main system to find the right solution.'}</p>
        <Link to="/" className="button-primary mt-8"><ArrowLeft className="h-4 w-4" /> {locale === 'es' ? 'Volver al inicio' : 'Back home'}</Link>
      </div>
    </section>
  );
};

const AppContent = () => {
  const { locale } = useSite();
  const whatsappMessage = locale === 'es'
    ? 'Hola Focus Ingeniería, quiero conversar sobre un proyecto.'
    : 'Hello Focus Ingeniería, I would like to discuss a project.';

  return (
    <div className="app-shell">
      <SeoManager />
      <a href="#main-content" className="skip-link">{locale === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Header />
      <main id="main-content">
        <Suspense fallback={<PageLoader />}>
          <PageWrapper>
            <Routes>
              <Route path="/" element={<HomeV2 />} />
              <Route path="/servicios" element={<ServicesIndex />} />
              <Route path="/servicios/sac" element={<SAC />} />
              <Route path="/servicios/met" element={<MET />} />
              <Route path="/servicios/siac" element={<SIAC />} />
              <Route path="/servicios/uas" element={<UAS />} />
              <Route path="/proyectos" element={<ProyectosIndex />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/noticias" element={<NoticiasIndex />} />
              <Route path="/empleo" element={<Empleo />} />
              <Route path="/posventa" element={<Posventa />} />
              <Route path="/soluciones" element={<SolucionesIndex />} />
              <Route path="/soluciones/:slug" element={<SolutionLanding />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageWrapper>
        </Suspense>
      </main>
      <Footer />
      <a
        href={`https://wa.me/573209802552?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-button"
        aria-label={locale === 'es' ? 'Contactar a Focus Ingeniería por WhatsApp' : 'Contact Focus Ingeniería on WhatsApp'}
      >
        <MessageCircle className="h-5 w-5" /><span>WhatsApp</span>
      </a>
    </div>
  );
};

export default function App() {
  const isEnglishRoute = window.location.pathname === '/en' || window.location.pathname.startsWith('/en/');
  return (
    <SiteProvider initialLocale={isEnglishRoute ? 'en' : 'es'}>
      <Router basename={isEnglishRoute ? '/en' : undefined}>
        <AppContent />
      </Router>
    </SiteProvider>
  );
}
