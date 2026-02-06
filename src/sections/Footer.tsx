import { Shield, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
  const services = [
    'Auditoría de Seguridad',
    'Firewall y Redes',
    'Respuesta a Incidentes',
    'Cifrado de Datos',
    'Seguridad en la Nube',
    'Pentesting',
    'Consultoría',
    'Monitoreo 24/7',
  ];

  const locations = [
    {
      country: 'Colombia',
      city: 'Bogotá',
      address: 'Cra 15 # 86 - 39, Oficina 301',
      phone: '+57 (1) 123-4567',
    },
    {
      country: 'México',
      city: 'Ciudad de México',
      address: 'Paseo de la Reforma 250',
      phone: '+52 (55) 1234-5678',
    },
    {
      country: 'Estados Unidos',
      city: 'Miami, FL',
      address: '100 East Pine Street, Suite 110',
      phone: '+1 (305) 123-4567',
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-3 mb-6">
              <Shield className="w-10 h-10 text-cyan-400" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight">
                  SECURE<span className="text-cyan-400">GUARD</span>
                </span>
              </div>
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Expertos en ciberseguridad protegiendo empresas contra amenazas 
              digitales desde 2009. Tu seguridad es nuestra prioridad.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Nuestros Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#servicios"
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-6">Nuestras Oficinas</h4>
            <div className="grid sm:grid-cols-3 gap-6">
              {locations.map((location, index) => (
                <div key={index} className="space-y-3">
                  <div>
                    <p className="text-cyan-400 font-medium text-sm">{location.country}</p>
                    <p className="text-white font-semibold">{location.city}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-slate-400 text-sm">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{location.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <span>{location.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Email */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href="mailto:contacto@secureguard.com" className="hover:text-cyan-400 transition-colors">
                  contacto@secureguard.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} SecureGuard Ciberseguridad. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-cyan-400 text-sm transition-colors">
              Políticas de Privacidad
            </a>
            <a href="#" className="text-slate-500 hover:text-cyan-400 text-sm transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
