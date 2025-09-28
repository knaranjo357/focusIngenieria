import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Wifi, Brain, Bone as Drone } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Container } from '../layout/Container';

const services = [
  {
    icon: Shield,
    title: 'SAC – Smart Security',
    description:
      'Videovigilancia, control de accesos, detección de incendios y centros de control listos para operar 24/7.',
    to: '/servicios/sac',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Wifi,
    title: 'MET – City Solutions',
    description:
      'Zonas WiFi, telecom, tráfico inteligente y alumbrado eficiente para ciudades conectadas.',
    to: '/servicios/met',
    color: 'from-cyan-500 to-green-500',
  },
  {
    icon: Brain,
    title: 'SIAC – Smart Innovation',
    description:
      'Desarrollo de software, cloud, ciberseguridad y analítica/IA aplicadas a operaciones.',
    to: '/servicios/siac',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Drone,
    title: 'UAS – SkyGuard',
    description:
      'Drones para inspección y monitoreo, y soluciones antidrones para entornos críticos.',
    to: '/servicios/uas',
    color: 'from-emerald-500 to-teal-500',
  },
];

export const ServicesGrid: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Nuestras Unidades de Negocio
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Soluciones integrales especializadas en seguridad, conectividad, innovación y operaciones aéreas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.to}
                to={service.to}
                className="block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                aria-label={service.title}
              >
                <Card className="group cursor-pointer h-full transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                  <CardHeader className="pb-4">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${service.color} mb-4 transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl mb-2 transition-colors group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {/* Toda la tarjeta es clickeable; no hay botón interno */}
                    <span className="sr-only">Ir a {service.title}</span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link to="/servicios">Explorar todos los servicios</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
};
