import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: '¿Qué servicios de ciberseguridad ofrece SecureGuard?',
      answer: 'Ofrecemos un portafolio completo que incluye: auditorías de seguridad, gestión de firewalls y redes, respuesta a incidentes 24/7, cifrado de datos, seguridad en la nube (AWS, Azure, GCP), pruebas de penetración (pentesting), consultoría en cumplimiento normativo y monitoreo continuo de amenazas.',
    },
    {
      question: '¿Cuánto cuesta contratar servicios de ciberseguridad?',
      answer: 'Los costos varían según el tamaño de tu organización, la complejidad de tu infraestructura y los servicios específicos que necesites. Ofrecemos consultas gratuitas para evaluar tus necesidades y proporcionar un presupuesto personalizado sin compromiso.',
    },
    {
      question: '¿Cuánto tiempo toma implementar una solución de seguridad?',
      answer: 'El tiempo de implementación depende del alcance del proyecto. Una auditoría básica puede completarse en 1-2 semanas, mientras que una implementación completa de seguridad empresarial puede tomar 2-3 meses. Siempre proporcionamos un cronograma detallado antes de iniciar cualquier proyecto.',
    },
    {
      question: '¿Qué certificaciones tiene el equipo de SecureGuard?',
      answer: 'Nuestro equipo cuenta con las certificaciones más reconocidas de la industria: CISSP, CEH (Certified Ethical Hacker), OSCP (Offensive Security Certified Professional), CISM, CompTIA Security+, AWS Certified Security Specialty, y Azure Security Engineer.',
    },
    {
      question: '¿Ofrecen soporte 24/7?',
      answer: 'Sí, nuestro Centro de Operaciones de Seguridad (SOC) opera las 24 horas, los 365 días del año. Contamos con equipos en diferentes zonas horarias para garantizar una respuesta inmediata ante cualquier incidente de seguridad.',
    },
    {
      question: '¿Cómo puedo saber si mi empresa necesita servicios de ciberseguridad?',
      answer: 'Toda empresa que maneje datos digitales necesita protección. Señales de alerta incluyen: no tener un inventario de activos digitales, ausencia de políticas de seguridad, empleados sin capacitación en seguridad, uso de software desactualizado, o haber experimentado intentos de ataques anteriormente. Ofrecemos una evaluación gratuita de tu postura de seguridad.',
    },
    {
      question: '¿Qué industrias atienden?',
      answer: 'Trabajamos con empresas de todos los tamaños y sectores, incluyendo: banca y finanzas, salud, retail, manufactura, tecnología, gobierno, educación, energía y servicios profesionales. Cada industria tiene requisitos específicos de cumplimiento que conocemos a fondo.',
    },
    {
      question: '¿Cómo garantizan la confidencialidad de nuestra información?',
      answer: 'La confidencialidad es nuestra prioridad. Todos nuestros empleados firman acuerdos de no divulgación (NDA), utilizamos cifrado de grado militar para todas las comunicaciones, y seguimos estrictos protocolos de manejo de información sensible. Además, contamos con pólizas de seguro de responsabilidad profesional.',
    },
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Preguntas
            <span className="text-gradient"> Frecuentes</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Encuentra respuestas a las dudas más comunes sobre nuestros servicios.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-slate-900 rounded-xl border border-slate-800 px-6 data-[state=open]:border-cyan-500/50"
            >
              <AccordionTrigger className="text-left text-white hover:text-cyan-400 py-5 text-base font-medium [&[data-state=open]>svg]:text-cyan-400">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-400 pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 rounded-2xl bg-slate-900 border border-slate-800">
          <p className="text-white font-semibold mb-2">¿No encontraste tu respuesta?</p>
          <p className="text-slate-400 mb-4">
            Contáctanos directamente y te responderemos a la brevedad.
          </p>
          <a
            href="mailto:contacto@secureguard.com"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium"
          >
            contacto@secureguard.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
