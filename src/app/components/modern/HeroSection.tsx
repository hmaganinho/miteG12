import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '../../../imports/ChatGPT_Image_18_04_2026,_13_49_20.png';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-[var(--creamy-latte)] via-[var(--soft-cream)] to-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[var(--warm-cappuccino)] opacity-10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[var(--caramel-roast)] opacity-10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[var(--warm-cappuccino)] shadow-sm">
              <Sparkles className="w-4 h-4 text-[var(--caramel-roast)]" />
              <span className="text-xs font-light tracking-widest uppercase text-[var(--mocha-bean)]">Micropigmentação · Maia, Porto</span>
            </div>

            <h1 className="font-['Cormorant_Garamond'] text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--espresso-shot)] leading-tight">Cada <span className="italic text-[var(--caramel-roast)] font-normal">rosto</span> conta uma história.</h1>

            <p className="text-lg sm:text-xl font-light text-[var(--mocha-bean)] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              E merece ser cuidado com atenção, detalhe e respeito pela sua essência.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--mocha-bean)] transition-all duration-300 shadow-lg hover:shadow-xl">
                Marcar Consulta Gratuita
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://wa.me/351912318665"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-[var(--caramel-roast)] text-[var(--mocha-bean)] text-sm font-light tracking-wide uppercase hover:bg-[var(--caramel-roast)] hover:text-white transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Falar no WhatsApp
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[var(--warm-cappuccino)]">
              <div className="text-center lg:text-left">
                <div className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--caramel-roast)]">2024</div>
                <div className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)] mt-1">Ano de Fundação</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--caramel-roast)]">100%</div>
                <div className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)] mt-1">Foco na Naturalidade</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Cormorant_Garamond'] text-4xl font-light text-[var(--caramel-roast)]">ATUAÇÃO</div>
                <div className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)] mt-1">Micropigmentação & Estética Facial</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative aspect-[3/4] bg-gradient-to-br from-[var(--warm-cappuccino)] to-[var(--mocha-bean)] rounded-lg shadow-2xl overflow-hidden">
              <img
                src={heroImage}
                alt="MiTé - Micropigmentação e Estética Facial"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white px-6 py-4 rounded-lg shadow-xl border border-[var(--creamy-latte)]">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="font-['Cormorant_Garamond'] text-3xl font-light text-[var(--espresso-shot)]">100%</div>
                  <div className="text-xs font-light tracking-wide uppercase text-[var(--mocha-bean)]">Satisfação</div>
                </div>
                <div className="h-12 w-px bg-[var(--warm-cappuccino)]" />
                <div className="text-sm font-light text-[var(--mocha-bean)] max-w-[120px]">
                  Resultados naturais garantidos
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
