import { Calendar, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTA = () => {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-700 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
                Asesoría Consultiva
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
                Agendemos una
                <span className="text-gradient"> Reunión Pronto</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                En SecureGuard construimos relaciones sólidas con nuestros clientes. 
                Permítenos evaluar tus necesidades de seguridad y diseñar una 
                estrategia personalizada para tu organización.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Llámanos</p>
                    <p className="text-white font-semibold">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Escríbenos</p>
                    <p className="text-white font-semibold">contacto@secureguard.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-slate-950/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Consulta Gratuita</h3>
                  <p className="text-slate-400">30 minutos de asesoría</p>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  'Evaluación inicial de seguridad',
                  'Análisis de vulnerabilidades básico',
                  'Recomendaciones personalizadas',
                  'Presupuesto sin compromiso',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold py-6 group"
              >
                Agendar Ahora
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>

              <p className="text-center text-slate-500 text-sm mt-4">
                Sin compromiso. Cancela en cualquier momento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
