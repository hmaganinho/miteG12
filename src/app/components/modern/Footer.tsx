import { Instagram, Facebook, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    pages: [
      { name: 'Início', href: '#home' },
      { name: 'Sobre', href: '#about' },
      { name: 'Serviços', href: '#services' },
      { name: 'Galeria', href: '#gallery' },
      { name: 'Testemunhos', href: '#testimonials' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Contactos', href: '#contact' }
    ],
    services: [
      { name: 'Micropigmentação Sobrancelhas', href: '#services' },
      { name: 'Micropigmentação Lábios', href: '#services' },
      { name: 'Lifting de Pestanas', href: '#services' },
      { name: 'Laminação de Pestanas', href: '#services' },
      { name: 'Recuperação de Sobrancelhas', href: '#services' },
      { name: 'Consulta Gratuita', href: '#contact' }
    ],
    legal: [
      { name: 'Política de Privacidade', href: '#' },
      { name: 'Termos e Condições', href: '#' },
      { name: 'Livro de Reclamações', href: '#' },
      { name: 'RGPD', href: '#' },
      { name: 'Legislação Sanitária', href: '#' }
    ]
  };

  return (
    <footer className="bg-[var(--espresso-shot)] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-light text-white mb-4 tracking-wider">
              Mi<span className="text-[var(--caramel-roast)] font-medium">Té</span>
            </h2>
            <p className="text-sm font-light text-[var(--warm-cappuccino)] leading-relaxed mb-6">
              Micropigmentação e Estética Facial em plena Maia, Porto. Arte ao serviço da tua beleza natural.
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[var(--caramel-roast)] rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-white/80 group-hover:text-white" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[var(--caramel-roast)] rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-white/80 group-hover:text-white" />
              </a>
            </div>

            <p className="text-xs font-light text-[var(--warm-cappuccino)]/60">
              Segue-nos nas redes sociais
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-light tracking-widest uppercase text-[var(--caramel-roast)] mb-6">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navigation.pages.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm font-light text-[var(--warm-cappuccino)] hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-light tracking-widest uppercase text-[var(--caramel-roast)] mb-6">
              Serviços
            </h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm font-light text-[var(--warm-cappuccino)] hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-xs font-light tracking-widest uppercase text-[var(--caramel-roast)] mb-6">
              Informação Legal
            </h3>
            <ul className="space-y-3 mb-8">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm font-light text-[var(--warm-cappuccino)] hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-2 pt-6 border-t border-white/10">
              <p className="text-xs font-light text-[var(--warm-cappuccino)]">
                <strong className="font-medium text-white">Telefone:</strong><br />
                (+351) 912 345 678
              </p>
              <p className="text-xs font-light text-[var(--warm-cappuccino)]">
                <strong className="font-medium text-white">Email:</strong><br />
                geral@mite-beauty.pt
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xs font-light text-[var(--warm-cappuccino)]/70 text-center md:text-left">
              © {currentYear} MiTé – Micropigmentação & Estética Facial · Maia, Porto · NIF 123456789
            </div>
            <div className="flex items-center gap-2 text-xs font-light text-[var(--warm-cappuccino)]/70">
              Feito com <Heart className="w-3 h-3 fill-[var(--caramel-roast)] text-[var(--caramel-roast)]" /> em Portugal
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
