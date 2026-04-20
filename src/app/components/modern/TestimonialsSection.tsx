import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Ana Sofia M.',
      service: 'Sobrancelhas Hairstrokes',
      rating: 5,
      text: 'Finalmente tenho as sobrancelhas que sempre quis! O resultado é tão natural que ninguém acredita que são micropigmentadas. A atenção ao detalhe e o profissionalismo são excepcionais.',
      image: ''
    },
    {
      name: 'Catarina F.',
      service: 'Lifting de Pestanas',
      rating: 5,
      text: 'O lifting de pestanas mudou completamente a minha manhã. Acordo já com os olhos abertos e definidos. Recomendo a todas que querem um olhar natural mas marcante.',
      image: ''
    },
    {
      name: 'Margarida R.',
      service: 'Lábios Blush',
      rating: 5,
      text: 'O atendimento foi cuidado do início ao fim. A micropigmentação dos lábios ficou exatamente como eu queria — subtil, feminino e com uma cor perfeita para o meu tom de pele.',
      image: ''
    },
    {
      name: 'Joana P.',
      service: 'Ombre Brows',
      rating: 5,
      text: 'Profissionalismo de excelência! O espaço é acolhedor, limpo e transmite muita confiança. As minhas sobrancelhas ficaram perfeitas e o resultado durou muito mais do que esperava.',
      image: ''
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[var(--espresso-shot)] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--caramel-roast)] opacity-5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--warm-cappuccino)] opacity-5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--caramel-roast)]/20 text-[var(--caramel-roast)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            O que dizem as nossas clientes
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-white mb-6">
            Testemunhos de{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">confiança</span>
          </h2>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto mb-6" />
          <p className="text-lg font-light text-[var(--warm-cappuccino)] leading-relaxed">
            A satisfação das nossas clientes é a nossa maior recompensa
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-[var(--warm-cappuccino)]/20 p-8 rounded-lg hover:bg-white/10 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--caramel-roast)] text-[var(--caramel-roast)]" />
                ))}
              </div>

              <Quote className="w-10 h-10 text-[var(--caramel-roast)]/30 mb-4" />

              <p className="font-['Cormorant_Garamond'] text-lg font-light italic text-white/90 leading-relaxed mb-8">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-[var(--warm-cappuccino)]/20">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--warm-cappuccino)] to-[var(--caramel-roast)] rounded-full flex items-center justify-center text-white font-light">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-light text-white">{testimonial.name}</div>
                  <div className="text-xs font-light text-[var(--caramel-roast)] tracking-wide uppercase">
                    {testimonial.service}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-[var(--warm-cappuccino)]/20">
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] text-5xl font-light text-[var(--caramel-roast)] mb-2">98%</div>
            <div className="text-sm font-light text-white/80 tracking-wide uppercase">Taxa de Satisfação</div>
          </div>
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] text-5xl font-light text-[var(--caramel-roast)] mb-2">4.9</div>
            <div className="text-sm font-light text-white/80 tracking-wide uppercase">Avaliação Média</div>
          </div>
          <div className="text-center">
            <div className="font-['Cormorant_Garamond'] text-5xl font-light text-[var(--caramel-roast)] mb-2">95%</div>
            <div className="text-sm font-light text-white/80 tracking-wide uppercase">Clientes Recorrentes</div>
          </div>
        </div>
      </div>
    </section>
  );
}
