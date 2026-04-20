import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'A micropigmentação é dolorosa?',
      answer: 'A sensação é semelhante a um leve picadas. Antes de qualquer procedimento é aplicada anestesia tópica para minimizar ao máximo o desconforto. A grande maioria das clientes classifica o processo como muito tolerável e algumas nem sentem desconforto.'
    },
    {
      question: 'Quanto tempo dura a micropigmentação?',
      answer: 'Depende da técnica e do tipo de pele. Hairstrokes duram entre 12-18 meses, Ombre/Powder entre 18-24 meses, e lábios entre 2-3 anos. Fatores como exposição solar, tipo de pele, rotina de cuidados e metabolismo influenciam a durabilidade.'
    },
    {
      question: 'Preciso de fazer retoque?',
      answer: 'Sim. Incluímos sempre um retoque de toque (touch-up) entre 6 a 8 semanas após o procedimento inicial — está incluído no preço. Após isso, recomendamos retoques anuais ou conforme a necessidade para manter a intensidade da cor.'
    },
    {
      question: 'Existem contraindicações?',
      answer: 'Sim. Não é indicado para grávidas, pessoas com doenças autoimunes, problemas de coagulação, em tratamento com isotretinoína (Roacutan), ou com alergias conhecidas a pigmentos. Na consulta de diagnóstico gratuita analisamos o teu caso com detalhe e segurança.'
    },
    {
      question: 'Quais os cuidados após o tratamento?',
      answer: 'Nos primeiros 7-10 dias: manter a área seca, aplicar pomada cicatrizante fornecida, evitar sol direto, piscinas e saunas, não arrancar crostas. Enviamos um guia completo de cuidados pós-tratamento no dia do serviço, além de acompanhamento via WhatsApp.'
    },
    {
      question: 'O resultado fica igual às fotos da galeria?',
      answer: 'Cada rosto é único e os resultados variam consoante o tipo de pele, cor natural, formato do rosto e objetivos de cada cliente. Na consulta de diagnóstico definimos juntas o resultado pretendido, garantindo expectativas realistas e alinhadas com a tua identidade.'
    },
    {
      question: 'Posso fazer micropigmentação se tiver tatuagens?',
      answer: 'Sim, desde que não haja tatuagens na área específica a tratar. A micropigmentação usa pigmentos diferentes das tatuagens tradicionais (mais naturais e orgânicos) e é aplicada numa camada mais superficial da pele, o que permite resultados mais naturais.'
    },
    {
      question: 'Quanto tempo demora a cicatrizar completamente?',
      answer: 'A cicatrização externa ocorre em 7-10 dias. Porém, a cicatrização completa e a estabilização da cor ocorrem em 4-6 semanas. É normal a cor parecer mais intensa nos primeiros dias e depois clarear ligeiramente. A cor final será visível após o retoque.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--creamy-latte)] text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            Tens dúvidas?
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
            Perguntas{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">Frequentes</span>
          </h2>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto mb-6" />
          <p className="text-lg font-light text-[var(--mocha-bean)] leading-relaxed">
            Esclarecemos as principais dúvidas sobre micropigmentação e estética facial
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-[var(--creamy-latte)]/30 border-2 border-[var(--warm-cappuccino)] rounded-lg overflow-hidden hover:border-[var(--caramel-roast)] transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
              >
                <span className="font-light text-[var(--espresso-shot)] text-lg pr-8">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-[var(--caramel-roast)] text-white rounded-full">
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-[var(--mocha-bean)] font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-br from-[var(--creamy-latte)] to-[var(--warm-cappuccino)]/30 rounded-lg p-12 border-2 border-[var(--warm-cappuccino)]">
          <p className="text-xs font-light tracking-widest uppercase text-[var(--caramel-roast)] mb-4">
            Ainda com dúvidas?
          </p>
          <h3 className="font-['Cormorant_Garamond'] text-3xl font-light text-[var(--espresso-shot)] mb-6">
            Fala diretamente connosco
          </h3>
          <p className="text-[var(--mocha-bean)] font-light mb-8 max-w-2xl mx-auto">
            A nossa equipa está disponível para esclarecer todas as tuas questões e ajudar-te a escolher o tratamento ideal para ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/351912345678"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--caramel-roast)] text-white text-sm font-light tracking-wide uppercase hover:bg-[var(--mocha-bean)] transition-all duration-300 shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Falar no WhatsApp
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[var(--caramel-roast)] text-[var(--mocha-bean)] text-sm font-light tracking-wide uppercase hover:bg-[var(--caramel-roast)] hover:text-white transition-all duration-300"
            >
              Marcar Consulta Gratuita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
