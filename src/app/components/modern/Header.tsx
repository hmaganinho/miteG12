import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Início', href: '#home' },
    { label: 'Sobre', href: '#about' },
    { label: 'Serviços', href: '#services' },
    { label: 'Galeria', href: '#gallery' },
    { label: 'Testemunhos', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contactos', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="font-['Cormorant_Garamond'] text-3xl font-light text-[var(--espresso-shot)] tracking-wider">
              Mi<span className="text-[var(--caramel-roast)] font-medium">Té</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-light tracking-wide text-[var(--mocha-bean)] hover:text-[var(--caramel-roast)] transition-colors duration-200 uppercase"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://wa.me/351912345678"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--mocha-bean)] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </a>
            <button className="px-6 py-3 border-2 border-[var(--caramel-roast)] text-[var(--mocha-bean)] text-sm font-light tracking-wide uppercase hover:bg-[var(--caramel-roast)] hover:text-white transition-all duration-300">
              Marcar Consulta
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[var(--mocha-bean)] hover:text-[var(--caramel-roast)] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--creamy-latte)]">
          <nav className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block text-sm font-light tracking-wide text-[var(--mocha-bean)] hover:text-[var(--caramel-roast)] transition-colors uppercase"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 space-y-3">
              <a
                href="https://wa.me/351912345678"
                className="block w-full text-center px-6 py-3 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase"
              >
                WhatsApp
              </a>
              <button className="w-full px-6 py-3 border-2 border-[var(--caramel-roast)] text-[var(--mocha-bean)] text-sm font-light tracking-wide uppercase">
                Marcar Consulta
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
