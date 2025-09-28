import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '../ui/button';
import { Container } from '../layout/Container';

export const Hero: React.FC = () => {
  const scrollToServicios = useCallback(() => {
    const el = document.getElementById('servicios');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // Fallback: si no hay ancla en la misma página, navega a /servicios
      window.history.pushState({}, '', '/servicios');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }, []);

  const indicadores = [
    { color: 'bg-green-500', label: '210+ Proyectos' },
    { color: 'bg-cyan-500', label: '25 Ciudades' },
    { color: 'bg-orange-500', label: '20+ Años' },
    { color: 'bg-purple-500', label: '50+ Colaboradores' },
  ];

  return (
    <section
      className="
        relative min-h-screen flex items-center justify-center overflow-hidden
        bg-gradient-to-br from-slate-50 via-white to-cyan-50
        dark:from-slate-900 dark:via-slate-900 dark:to-slate-800
      "
    >
      {/* Fondo ligero, sin data-URI pesadas */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 opacity-80
          bg-[radial-gradient(1200px_600px_at_-10%_-10%,rgba(34,211,238,.10),transparent_60%),
              radial-gradient(900px_500px_at_110%_110%,rgba(16,185,129,.10),transparent_55%)]
          dark:opacity-100
        "
      />

      <Container className="relative z-10 text-center py-20">
        {/* Badge */}
        <div className="inline-flex items-center rounded-full px-4 py-2 bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-200 text-sm font-medium mb-8">
          <span className="h-2 w-2 bg-cyan-500 rounded-full mr-2 animate-pulse" />
          20+ años de experiencia en integración tecnológica
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-6">
          Integramos seguridad,{' '}
          <span className="bg-gradient-to-r from-cyan-500 to-green-500 bg-clip-text text-transparent">
            conectividad
          </span>{' '}
          y analítica
        </h1>

        {/* Sub / Copy */}
        <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 mb-4 max-w-4xl mx-auto leading-relaxed">
          para ciudades y empresas.
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto">
          <strong>210+ proyectos, 25 ciudades.</strong> Diseñamos, implementamos y operamos soluciones
          que elevan la seguridad y la continuidad operativa.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {/* Botón principal */}
          <Button size="lg" className="group" asChild>
            <Link to="/contacto" aria-label="Hablar con un asesor">
              Hablar con un asesor
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          {/* Ver proyectos (SPA) */}
          <Button size="lg" variant="outline" className="group" asChild>
            <Link to="/proyectos" aria-label="Ver proyectos">
              <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              Ver proyectos
            </Link>
          </Button>

          {/* Ver servicios (scroll suave si existe el ancla) */}
          <Button size="lg" variant="ghost" onClick={scrollToServicios} aria-label="Ver servicios">
            Ver servicios
          </Button>
        </div>

        {/* Indicadores de confianza */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-slate-500 dark:text-slate-400">
          {indicadores.map((it) => (
            <div key={it.label} className="flex items-center space-x-2">
              <div className={`h-3 w-3 rounded-full ${it.color}`} />
              <span className="text-sm font-medium">{it.label}</span>
            </div>
          ))}
        </div>
      </Container>

      {/* FAB móvil (opcional) */}
      <div className="sm:hidden fixed right-4 bottom-4 z-20">
        <Button size="lg" className="rounded-full shadow-lg" asChild>
          <Link to="/contacto" aria-label="Contactar ahora">
            <ArrowRight className="mr-2 h-5 w-5" />
            Contactar
          </Link>
        </Button>
      </div>
    </section>
  );
};