import { ArrowRight, Eye, Sparkles, Heart, Star } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Micropigmentação de Sobrancelhas',
      description: 'Hairstrokes, Ombre, Powder e técnicas combinadas para sobrancelhas perfeitas e naturais.',
      features: ['Resultado natural', 'Duração 12-24 meses', 'Sem dor'],
      price: 'A partir de 180€',
      duration: '2h',
      popular: true
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Micropigmentação de Lábios',
      description: 'Contorno, blush e aquarela para lábios com definição e cor natural durante anos.',
      features: ['Cor personalizada', 'Volume visual', 'Longa duração'],
      price: 'A partir de 200€',
      duration: '2h30'
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Lifting & Laminação de Pestanas',
      description: 'Curvatura permanente das pestanas naturais para um olhar aberto sem esforço.',
      features: ['Olhar realçado', 'Sem máscara diária', 'Efeito imediato'],
      price: 'A partir de 60€',
      duration: '1h'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Recuperação de Sobrancelhas',
      description: 'Protocolo intensivo para estimular crescimento e corrigir falhas.',
      features: ['Tratamento completo', 'Resultados visíveis', 'Acompanhamento'],
      price: 'Consulta incluída',
      duration: 'Variável'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--creamy-latte)] text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            O que oferecemos
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
            Serviços de{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">excelência</span>
          </h2>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto mb-6" />
          <p className="text-lg font-light text-[var(--mocha-bean)] leading-relaxed">
            Técnicas semipermanentes de precisão para sobrancelhas, lábios e pestanas. Resultados naturais que valorizam a tua identidade única.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-white to-[var(--creamy-latte)]/30 p-8 rounded-lg border-2 hover:border-[var(--caramel-roast)] transition-all duration-300 hover:shadow-xl ${
                service.popular ? 'border-[var(--caramel-roast)]' : 'border-[var(--warm-cappuccino)]'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-4 px-3 py-1 bg-[var(--caramel-roast)] text-white text-xs font-light tracking-wide uppercase rounded-full">
                  Popular
                </div>
              )}

              <div className="text-[var(--caramel-roast)] mb-6">
                {service.icon}
              </div>

              <h3 className="font-['Cormorant_Garamond'] text-2xl font-light text-[var(--espresso-shot)] mb-4 leading-tight">
                {service.title}
              </h3>

              <p className="text-sm font-light text-[var(--mocha-bean)] leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-light text-[var(--mocha-bean)]">
                    <div className="w-1.5 h-1.5 bg-[var(--caramel-roast)] rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-[var(--warm-cappuccino)] space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)]">Duração</span>
                  <span className="text-sm font-light text-[var(--espresso-shot)]">{service.duration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)]">Preço</span>
                  <span className="text-sm font-light text-[var(--caramel-roast)]">{service.price}</span>
                </div>
              </div>

              <button className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[var(--caramel-roast)] text-[var(--mocha-bean)] text-xs font-light tracking-wide uppercase hover:bg-[var(--caramel-roast)] hover:text-white transition-all duration-300 group-hover:shadow-lg">
                Saber Mais
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm font-light text-[var(--mocha-bean)] mb-6">
            Não encontraste o que procuras? Temos outros tratamentos disponíveis.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--espresso-shot)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--mocha-bean)] transition-all duration-300 shadow-lg"
          >
            Ver Todos os Serviços
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
