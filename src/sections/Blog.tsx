import { ArrowRight, Calendar, Clock } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'Tendencias en Ciberseguridad 2024: IA y Machine Learning',
      excerpt: 'Descubre cómo la inteligencia artificial está revolucionando la detección y respuesta a amenazas cibernéticas en tiempo real.',
      image: '/blog-tendencias.jpg',
      date: '15 Ene 2024',
      readTime: '8 min',
      category: 'Tendencias',
    },
    {
      title: 'Guía Completa: Protección contra Ransomware',
      excerpt: 'Aprende las mejores prácticas para prevenir, detectar y responder a ataques de ransomware en tu organización.',
      image: '/service-cifrado.jpg',
      date: '10 Ene 2024',
      readTime: '12 min',
      category: 'Guías',
    },
    {
      title: 'Cumplimiento GDPR y LGPD: Todo lo que Debes Saber',
      excerpt: 'Un análisis completo de los requisitos de protección de datos y cómo implementarlos efectivamente.',
      image: '/service-auditoria.jpg',
      date: '5 Ene 2024',
      readTime: '10 min',
      category: 'Regulaciones',
    },
  ];

  const stats = [
    { value: '43%', label: 'de las ciberataques afectan a PYMES' },
    { value: '$4.45M', label: 'costo promedio de una brecha de datos' },
    { value: '280 días', label: 'tiempo promedio para detectar una brecha' },
    { value: '95%', label: 'de los ataques son por error humano' },
  ];

  return (
    <section id="blog" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-slate-800/50 border border-slate-700"
            >
              <p className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2">
                {stat.value}
              </p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Blog
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Información y Tendencias de
            <span className="text-gradient"> Ciberseguridad</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Mantente informado sobre las últimas amenazas, mejores prácticas y 
            tendencias en el mundo de la ciberseguridad.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cyan-500/20 backdrop-blur-sm text-cyan-400 text-xs font-medium border border-cyan-500/30">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <button className="text-cyan-400 text-sm font-medium flex items-center gap-2 group/btn">
                  Leer más
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 rounded-full border border-slate-600 text-white hover:bg-slate-800 hover:border-cyan-500 transition-all">
            Ver todos los artículos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
