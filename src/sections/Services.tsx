import { Search, Shield, AlertTriangle, Lock, Cloud, Target } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Auditoría de Seguridad',
      description: 'Evaluación completa de vulnerabilidades en sistemas, redes y aplicaciones. Identificamos riesgos antes de que sean explotados.',
      image: '/service-auditoria.jpg',
      features: ['Escaneo de vulnerabilidades', 'Análisis de configuraciones', 'Reportes ejecutivos'],
    },
    {
      icon: Shield,
      title: 'Firewall y Redes',
      description: 'Protección perimetral avanzada con firewalls de última generación, segmentación de red y control de tráfico en tiempo real.',
      image: '/service-firewall.jpg',
      features: ['Firewalls Next-Gen', 'Segmentación de red', 'VPN seguras'],
    },
    {
      icon: AlertTriangle,
      title: 'Respuesta a Incidentes',
      description: 'Equipo especializado disponible 24/7 para contener, erradicar y recuperar tu infraestructura ante cualquier ataque.',
      image: '/service-incidentes.jpg',
      features: ['Respuesta 24/7', 'Análisis forense', 'Recuperación de datos'],
    },
    {
      icon: Lock,
      title: 'Cifrado de Datos',
      description: 'Protección de información sensible con algoritmos de encriptación de grado militar, tanto en tránsito como en reposo.',
      image: '/service-cifrado.jpg',
      features: ['Cifrado AES-256', 'Gestión de claves', 'Protección endpoints'],
    },
    {
      icon: Cloud,
      title: 'Seguridad en la Nube',
      description: 'Aseguramos tus infraestructuras cloud (AWS, Azure, GCP) con configuraciones seguras y monitoreo continuo.',
      image: '/service-consultoria.jpg',
      features: ['Cloud Security Posture', 'Protección de cargas', 'Cumplimiento SOC2'],
    },
    {
      icon: Target,
      title: 'Pentesting',
      description: 'Pruebas de penetración ética para identificar vulnerabilidades desde la perspectiva de un atacante real.',
      image: '/service-pentesting.jpg',
      features: ['Web/App Testing', 'Red Team', 'Social Engineering'],
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Soluciones de Ciberseguridad
            <span className="text-gradient"> Integrales</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Ofrecemos un portafolio completo de servicios para proteger tu organización 
            contra cualquier tipo de amenaza cibernética.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                
                {/* Icon */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-cyan-500/20 backdrop-blur-sm flex items-center justify-center border border-cyan-500/30">
                  <service.icon className="w-6 h-6 text-cyan-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="mt-6 text-cyan-400 text-sm font-medium flex items-center gap-2 group/btn">
                  Saber más
                  <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
