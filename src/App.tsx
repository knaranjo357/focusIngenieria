import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { GeometricBackground } from './components/layout/GeometricBackground';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { ServicesIndex } from './pages/Servicios/Index';
import { SAC } from './pages/Servicios/SAC';
import { MET } from './pages/Servicios/MET';
import { SIAC } from './pages/Servicios/SIAC';
import { UAS } from './pages/Servicios/UAS';
import { ProyectosIndex } from './pages/Proyectos/Index';
import { Nosotros } from './pages/Nosotros';
import { NoticiasIndex } from './pages/Noticias/Index';
import { Empleo } from './pages/Empleo';
import { Posventa } from './pages/Posventa';
import { Contacto } from './pages/Contacto';
import './index.css';

// Instant loading component
const PageLoader = () => (
  <div className="fixed inset-0 bg-slate-50 dark:bg-slate-900 flex items-center justify-center z-50">
    <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Ultra-smooth page transition wrapper
const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  useEffect(() => {
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="page-content">
      {children}
    </div>
  );
};

const AppContent = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <GeometricBackground />
      <Header />
      <main className="relative z-10">
        <Suspense fallback={<PageLoader />}>
          <PageWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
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
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </PageWrapper>
        </Suspense>
      </main>
      <Footer />
      
      {/* WhatsApp Floating Button - Always Visible */}
      <div className="whatsapp-float pointer-events-none">
        <a
          href="https://wa.me/573209802552"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-200 hover:scale-110 animate-pulse"
          aria-label="Contactar por WhatsApp"
          title="Chatea por WhatsApp"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </a>
      </div>


    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;