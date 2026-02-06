import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Carlos Rodríguez',
      role: 'CIO',
      company: 'Banco Financiero Internacional',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'SecureGuard transformó completamente nuestra postura de seguridad. Su equipo respondió a un intento de ransomware en minutos, evitando pérdidas millonarias.',
      rating: 5,
    },
    {
      name: 'María González',
      role: 'Directora de TI',
      company: 'SaludPlus Hospitalario',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      content: 'La auditoría de seguridad que realizaron nos ayudó a cumplir con HIPAA y proteger la información de nuestros pacientes. Profesionales excepcionales.',
      rating: 5,
    },
    {
      name: 'Alejandro Martínez',
      role: 'CEO',
      company: 'TechInnova Solutions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      content: 'Su servicio de pentesting reveló vulnerabilidades críticas que otros proveedores no habían detectado. Su enfoque proactivo es invaluable.',
      rating: 5,
    },
  ];

  const industries = [
    'Banca y Finanzas',
    'Salud',
    'Retail',
    'Manufactura',
    'Tecnología',
    'Gobierno',
    'Educación',
    'Energía',
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Ellos Confiaron en
            <span className="text-gradient"> Nosotros</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Empresas que mejoraron su seguridad y protegieron sus activos digitales 
            con nuestras soluciones.
          </p>
        </div>

        {/* Clients Image */}
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img
            src="/clientes.jpg"
            alt="Nuestros Clientes"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center">
                <Quote className="w-5 h-5 text-cyan-400" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-300 mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-slate-400 text-sm">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Industries */}
        <div className="text-center">
          <p className="text-slate-400 mb-6">Experiencia en diversas industrias</p>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-slate-800 text-slate-300 text-sm border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
