import { MapPin, Phone, Mail, Clock, CreditCard, Calendar } from 'lucide-react';

export default function ContactSection() {
  const businessHours = [
    { day: 'Segunda-feira', hours: '10h – 19h' },
    { day: 'Terça-feira', hours: '10h – 19h' },
    { day: 'Quarta-feira', hours: '10h – 19h' },
    { day: 'Quinta-feira', hours: '10h – 19h' },
    { day: 'Sexta-feira', hours: '10h – 18h' },
    { day: 'Sábado', hours: '09h – 14h' },
    { day: 'Domingo', hours: 'Fechado', closed: true }
  ];

  const paymentMethods = [
    'Cartão de Débito',
    'Cartão de Crédito',
    'Multibanco',
    'Transferência Bancária',
    'MBWay',
    'Dinheiro'
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--creamy-latte)] text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            Estamos aqui
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
            Fala{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">connosco</span>
          </h2>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto mb-6" />
          <p className="text-lg font-light text-[var(--mocha-bean)] leading-relaxed">
            Visita-nos em plena Maia, Porto, ou contacta-nos por WhatsApp, telefone ou email
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-gradient-to-br from-[var(--creamy-latte)]/30 to-white border-2 border-[var(--warm-cappuccino)] p-8 rounded-lg hover:border-[var(--caramel-roast)] transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--caramel-roast)] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[var(--espresso-shot)] mb-2">Morada</h3>
                  <p className="text-[var(--mocha-bean)] font-light leading-relaxed">
                    Rua da Estação nº47<br />
                    4475-631 Maia, Portugal
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-gradient-to-br from-[var(--creamy-latte)]/30 to-white border-2 border-[var(--warm-cappuccino)] p-8 rounded-lg hover:border-[var(--caramel-roast)] transition-all duration-300">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--caramel-roast)] text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-[var(--espresso-shot)] mb-2">Telefone & WhatsApp</h3>
                    <div className="space-y-1">
                      <a href="tel:+351912318665" className="block text-[var(--caramel-roast)] hover:text-[var(--mocha-bean)] transition-colors">
                        (+351) 912 318 665
                      </a>
                      <a href="https://wa.me/351912318665" className="block text-[var(--caramel-roast)] hover:text-[var(--mocha-bean)] transition-colors">
                        WhatsApp: (+351) 912 318 665
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-6 border-t border-[var(--warm-cappuccino)]">
                  <div className="w-12 h-12 bg-[var(--caramel-roast)] text-white rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-[var(--espresso-shot)] mb-2">Email</h3>
                    <a href="mailto:geral@mite-beauty.pt" className="text-[var(--caramel-roast)] hover:text-[var(--mocha-bean)] transition-colors">
                      geral@mite-beauty.pt
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-[var(--creamy-latte)]/30 to-white border-2 border-[var(--warm-cappuccino)] p-8 rounded-lg hover:border-[var(--caramel-roast)] transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[var(--caramel-roast)] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-[var(--espresso-shot)] mt-2">Horário de Funcionamento</h3>
              </div>
              <div className="space-y-3 pl-16">
                {businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className={`font-light ${schedule.closed ? 'text-[var(--mocha-bean)]/50' : 'text-[var(--mocha-bean)]'}`}>
                      {schedule.day}
                    </span>
                    <span className={`font-light ${schedule.closed ? 'text-[var(--mocha-bean)]/50 italic' : 'text-[var(--espresso-shot)]'}`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-gradient-to-br from-[var(--creamy-latte)]/30 to-white border-2 border-[var(--warm-cappuccino)] p-8 rounded-lg hover:border-[var(--caramel-roast)] transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[var(--caramel-roast)] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-[var(--espresso-shot)] mt-2">Métodos de Pagamento</h3>
              </div>
              <div className="flex flex-wrap gap-2 pl-16">
                {paymentMethods.map((method, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white border border-[var(--warm-cappuccino)] text-xs font-light text-[var(--mocha-bean)] rounded-full"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Map & Booking */}
          <div className="space-y-8">
            {/* Google Maps */}
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg border-2 border-[var(--warm-cappuccino)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.0!2d-8.6217!3d41.2357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE0JzA4LjUiTiA4wrAzNycxOC4xIlc!5e0!3m2!1spt-PT!2spt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização MiTé - Rua da Estação nº47, Maia"
              />
            </div>

            {/* Booking Card */}
            <div className="bg-gradient-to-br from-[var(--espresso-shot)] to-[var(--mocha-bean)] p-8 rounded-lg text-white shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[var(--caramel-roast)] rounded-full flex items-center justify-center">
                  <Calendar className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-['Cormorant_Garamond'] font-light mb-1">
                    Marcação Online
                  </h3>
                  <p className="text-xs font-light text-white/70 tracking-wide uppercase">
                    Rápido e Simples
                  </p>
                </div>
              </div>

              <p className="text-sm font-light text-white/90 leading-relaxed mb-8">
                Reserva a tua consulta de diagnóstico <strong className="font-medium">gratuita</strong> ou agenda diretamente o teu tratamento. Resposta garantida em 24h.
              </p>

              <div className="space-y-3">
                <button className="w-full px-8 py-4 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--warm-cappuccino)] transition-all duration-300 shadow-lg hover:shadow-xl">
                  Marcar Consulta Gratuita
                </button>
                <a
                  href="https://wa.me/351912318665"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white text-sm font-light tracking-wide uppercase hover:bg-white/10 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp Direto
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
