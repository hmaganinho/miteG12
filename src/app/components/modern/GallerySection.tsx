import { ArrowRight, Play } from 'lucide-react';
import { useState } from 'react';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'brows', label: 'Sobrancelhas' },
    { id: 'lips', label: 'Lábios' },
    { id: 'lashes', label: 'Pestanas' }
  ];

  const galleryItems = [
    { category: 'brows', label: 'Hairstrokes Naturais', gradient: 'from-[#D6BFA6] to-[#B08968]' },
    { category: 'brows', label: 'Ombre Powder', gradient: 'from-[#C4A882] to-[#7A553A]' },
    { category: 'lips', label: 'Lábios Blush Tone', gradient: 'from-[#D4A898] to-[#B08968]' },
    { category: 'lashes', label: 'Lifting de Pestanas', gradient: 'from-[#C9B594] to-[#82603A]' },
    { category: 'brows', label: 'Microblading', gradient: 'from-[#B8926A] to-[#6B4D32]' },
    { category: 'lips', label: 'Aquarela Lips', gradient: 'from-[#DEC0A0] to-[#9A6840]' }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[var(--creamy-latte)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-white text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            Resultados Reais
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
            Antes &{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">Depois</span>
          </h2>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto mb-6" />
          <p className="text-lg font-light text-[var(--mocha-bean)] leading-relaxed">
            Vê a transformação natural e elegante das nossas clientes
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 text-sm font-light tracking-wide uppercase transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-[var(--caramel-roast)] text-white shadow-lg'
                  : 'bg-white text-[var(--mocha-bean)] hover:bg-[var(--warm-cappuccino)] hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-[3/4] bg-gradient-to-br rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              style={{ backgroundImage: `linear-gradient(to bottom right, ${item.gradient})` }}
            >
              {/* Before/After Split */}
              <div className="absolute inset-0 flex">
                <div className="flex-1 bg-gradient-to-br from-[#8C7057] to-[#6B4D32] flex items-center justify-center">
                  <span className="text-white/60 text-xs font-light tracking-widest uppercase">Antes</span>
                </div>
                <div className="w-px bg-white/20" />
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-white/60 text-xs font-light tracking-widest uppercase">Depois</span>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[var(--espresso-shot)]/0 group-hover:bg-[var(--espresso-shot)]/60 transition-all duration-300 flex items-end p-6">
                <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white text-sm font-light tracking-wide uppercase">{item.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Placeholder */}
        <div className="bg-white rounded-lg p-12 text-center border-2 border-dashed border-[var(--warm-cappuccino)] hover:border-[var(--caramel-roast)] transition-colors">
          <Play className="w-16 h-16 text-[var(--caramel-roast)]/40 mx-auto mb-4" />
          <p className="text-xs font-light tracking-widest uppercase text-[var(--caramel-roast)] mb-2">
            Vídeo Demonstração
          </p>
          <p className="text-sm font-light text-[var(--mocha-bean)]">
            Área para integração de vídeo (YouTube / Instagram Reel)
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--mocha-bean)] transition-all duration-300 shadow-lg"
          >
            Ver Galeria Completa
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
