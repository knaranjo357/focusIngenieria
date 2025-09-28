import React from 'react';
import { Hero } from '../components/blocks/Hero';
import { ServicesGrid } from '../components/blocks/ServicesGrid';
import { Differentiators } from '../components/blocks/Differentiators';
import { KPICounter } from '../components/blocks/KPICounter';
import { FeaturedCases } from '../components/blocks/FeaturedCases';
import { ClientsLogos } from '../components/blocks/ClientsLogos';
import { NewsSection } from '../components/blocks/NewsSection';
import { CTASection } from '../components/blocks/CTASection';

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* SEO Meta Tags */}
      <title>Focus Ingeniería – Integración en seguridad, telecom y smart city</title>
      <meta 
        name="description" 
        content="Diseñamos, implementamos y operamos soluciones integrales en seguridad, conectividad y analítica para ciudades y empresas. 20+ años, 210+ proyectos, 25 ciudades." 
      />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Focus Ingeniería – Integración en seguridad, telecom y smart city" />
      <meta property="og:description" content="Diseñamos, implementamos y operamos soluciones integrales en seguridad, conectividad y analítica para ciudades y empresas." />
      <meta property="og:image" content="/og/focus-home.jpg" />
      <meta name="twitter:card" content="summary_large_image" />

      {/* Page Sections */}
      <Hero />
      <ServicesGrid />
      <Differentiators />
      <KPICounter />
      <FeaturedCases />
      <ClientsLogos />
      <NewsSection />
      <CTASection />
    </div>
  );
};