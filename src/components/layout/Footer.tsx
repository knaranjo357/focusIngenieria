import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Linkedin as LinkedIn, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-green-400 flex items-center justify-center">
                <span className="text-slate-900 font-bold text-sm">FI</span>
              </div>
              <span className="text-xl font-bold text-white">Focus Ingeniería</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              Desde 2003, integramos tecnología para elevar la seguridad, la continuidad y la competitividad de territorios e infraestructuras.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-cyan-400" />
                <span className="text-sm">Calle 21 No. 18 - 16, Barrio Alarcón, Bucaramanga, Santander</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-cyan-400" />
                <span className="text-sm">+57 320-980-2552</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-cyan-400" />
                <span className="text-sm">info@focusingenieria.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-cyan-400" />
                <span className="text-sm">Lun - Vie: 8:00 AM - 6:00 PM</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-cyan-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-cyan-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-cyan-600 transition-colors">
                <LinkedIn className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-cyan-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><a href="/servicios/sac" className="hover:text-cyan-400 transition-colors">SAC – Smart Security</a></li>
              <li><a href="/servicios/met" className="hover:text-cyan-400 transition-colors">MET – City Solutions</a></li>
              <li><a href="/servicios/siac" className="hover:text-cyan-400 transition-colors">SIAC – Smart Innovation</a></li>
              <li><a href="/servicios/uas" className="hover:text-cyan-400 transition-colors">UAS – SkyGuard</a></li>
              <li><a href="/posventa" className="hover:text-cyan-400 transition-colors">Posventa</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li><a href="/nosotros" className="hover:text-cyan-400 transition-colors">Nosotros</a></li>
              <li><a href="/proyectos" className="hover:text-cyan-400 transition-colors">Proyectos</a></li>
              <li><a href="/noticias" className="hover:text-cyan-400 transition-colors">Noticias</a></li>
              <li><a href="/empleo" className="hover:text-cyan-400 transition-colors">Empleo</a></li>
              <li><a href="/contacto" className="hover:text-cyan-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-400">
              © 2024 Focus Ingeniería S.A.S. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/politicas/privacidad" className="text-sm hover:text-cyan-400 transition-colors">
                Política de Privacidad
              </a>
              <a href="/politicas/cookies" className="text-sm hover:text-cyan-400 transition-colors">
                Cookies
              </a>
              <a href="/terminos" className="text-sm hover:text-cyan-400 transition-colors">
                Términos
              </a>
              <a href="/sitemap" className="text-sm hover:text-cyan-400 transition-colors">
                Mapa del sitio
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Focus Ingeniería S.A.S",
            "url": "https://focusingenieria.com/",
            "logo": "https://focusingenieria.com/og/logo.png",
            "contactPoint": [{
              "@type": "ContactPoint",
              "telephone": "+57-320-980-2552",
              "contactType": "customer service",
              "areaServed": "CO"
            }],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Calle 21 No. 18 - 16, Barrio Alarcón",
              "addressLocality": "Bucaramanga",
              "addressRegion": "Santander",
              "addressCountry": "CO"
            }
          })
        }}
      />
    </footer>
  );
};