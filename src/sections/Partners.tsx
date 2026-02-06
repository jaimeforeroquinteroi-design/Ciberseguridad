import { Handshake } from 'lucide-react';

const Partners = () => {
  const partners = [
    { name: 'Cisco', category: 'Networking & Security' },
    { name: 'Fortinet', category: 'Firewalls' },
    { name: 'Palo Alto', category: 'Next-Gen Firewalls' },
    { name: 'CrowdStrike', category: 'Endpoint Security' },
    { name: 'Microsoft', category: 'Cloud Security' },
    { name: 'AWS', category: 'Cloud Infrastructure' },
    { name: 'Splunk', category: 'SIEM' },
    { name: 'SentinelOne', category: 'EDR' },
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
            <Handshake className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">
              Alianzas Estratégicas
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Empresa de Ciberseguridad en Alianza con
            <span className="text-gradient"> Líderes Tecnológicos</span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Contamos con certificaciones y alianzas con las principales empresas de 
            tecnología en seguridad. Permitiéndonos ofrecer soluciones de clase mundial.
          </p>
        </div>

        {/* Partners Image */}
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img
            src="/aliados.jpg"
            alt="Nuestros Aliados"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 text-center"
            >
              <h4 className="text-white font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
                {partner.name}
              </h4>
              <p className="text-slate-500 text-sm">{partner.category}</p>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-4">Todas nuestras estrategias están basadas en</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['ISO 27001', 'NIST', 'COBIT', 'ITIL'].map((standard, index) => (
              <span
                key={index}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 font-semibold border border-cyan-500/30"
              >
                {standard}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
