import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const About = () => {
  const features = [
    'Auditorías de seguridad completas',
    'Monitoreo 24/7 de amenazas',
    'Respuesta inmediata a incidentes',
    'Cumplimiento normativo (ISO 27001, GDPR)',
    'Equipo de expertos certificados',
    'Tecnología de última generación',
  ];

  return (
    <section id="nosotros" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/team-security.jpg"
                alt="Equipo de Seguridad"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-slate-800 rounded-xl p-6 shadow-xl shadow-cyan-500/10 border border-slate-700 max-w-xs">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                  <span className="text-2xl font-bold text-cyan-400">24/7</span>
                </div>
                <div>
                  <p className="text-white font-semibold">SOC Operativo</p>
                  <p className="text-slate-400 text-sm">Centro de Operaciones</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm">
                Nuestro centro de seguridad opera las 24 horas, los 365 días del año.
              </p>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-cyan-500/30 rounded-xl -z-10" />
            <div className="absolute -bottom-4 left-1/4 w-16 h-16 bg-cyan-500/10 rounded-full blur-xl" />
          </div>

          {/* Content */}
          <div>
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
              SecureGuard Ciberseguridad
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
              Estrategias de Seguridad
              <span className="text-gradient"> Enfocadas en Resultados</span>
            </h2>
            
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              En SecureGuard, ayudamos a <span className="text-cyan-400 font-semibold">Directores de TI, 
              CISOs y Empresarios</span> a proteger sus activos digitales, prevenir 
              ataques cibernéticos, cumplir con regulaciones y mantener la continuidad 
              del negocio.
            </p>
            
            <p className="text-slate-400 mb-8 leading-relaxed">
              Nuestro proceso está basado en el concepto de defensa en profundidad, 
              abordamos cada proyecto con un enfoque analítico, combinando inteligencia 
              artificial, experiencia humana, metodologías probadas y tecnología de 
              vanguardia, desarrollando soluciones que marcan la diferencia.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-8 group"
            >
              Conoce Nuestros Servicios
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
