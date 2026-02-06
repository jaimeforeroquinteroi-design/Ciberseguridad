import { useEffect, useRef, useState } from 'react';
import { Award, Users, Building2, Globe, TrendingUp, Shield } from 'lucide-react';

const WhyUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Award, value: 15, suffix: '+', label: 'Años de Experiencia' },
    { icon: Users, value: 50, suffix: '+', label: 'Expertos Certificados' },
    { icon: Building2, value: 500, suffix: '+', label: 'Clientes Protegidos' },
    { icon: Globe, value: 12, suffix: '', label: 'Países con Presencia' },
    { icon: TrendingUp, value: 99, suffix: '%', label: 'Tasa de Retención' },
    { icon: Shield, value: 0, suffix: '', label: 'Brechas Exitosas' },
  ];

  const certifications = [
    'CISSP', 'CEH', 'OSCP', 'CISM', 'CompTIA Security+', 'AWS Security'
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            ¿Por Qué SecureGuard?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Una Empresa de Ciberseguridad
            <span className="text-gradient"> a tu Medida</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Nos basamos en procesos probados y validados de generación de resultados 
            tangibles, aportando al crecimiento y seguridad de las empresas.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 text-center">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <stat.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  {isVisible ? (
                    <Counter end={stat.value} suffix={stat.suffix} />
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="text-center">
          <p className="text-slate-400 mb-6">Certificaciones de nuestro equipo</p>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-slate-800 text-cyan-400 text-sm font-medium border border-slate-700 hover:border-cyan-500/50 transition-colors"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Counter Animation Component
const Counter = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}{suffix}</span>;
};

export default WhyUs;
