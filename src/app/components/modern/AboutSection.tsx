import { Award, Heart, Shield, Sparkles } from 'lucide-react';
import miteImage from '../../../imports/mite.png';

export default function AboutSection() {
  const certifications = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Certificação Internacional PMU',
      description: 'Micropigmentação Profissional'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Formação Avançada',
      description: 'Hairstrokes & Ombre Brows'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Licença Sanitária',
      description: 'Autorização DGS Portugal'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Especialista em Cor',
      description: 'Teoria e Aplicação de Pigmentos'
    }
  ];

  const values = [
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Naturalidade',
      description: 'Resultados que realçam sem exageros. O objetivo é parecer que nasceste assim, valorizando a tua beleza única.'
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Segurança',
      description: 'Materiais certificados, higiene rigorosa e total cumprimento das normas sanitárias em vigor.'
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Personalização',
      description: 'Cada tratamento é adaptado ao teu rosto, tom de pele, estilo de vida e aos objetivos que desejas alcançar.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-[var(--creamy-latte)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] bg-gradient-to-br from-[var(--warm-cappuccino)] to-[var(--mocha-bean)] rounded-lg shadow-2xl overflow-hidden">
              <img 
                src={miteImage} 
                alt="Profissional MiTé - Micropigmentação e Estética Facial"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--caramel-roast)] opacity-10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-2 bg-[var(--creamy-latte)] text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
                A Especialista
              </span>
              <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
                Sobre{' '}
                <span className="italic text-[var(--caramel-roast)] font-normal">Mim</span>
              </h2>
              <div className="w-16 h-px bg-[var(--caramel-roast)] mb-6" />
            </div>

            <div className="space-y-4 text-[var(--mocha-bean)] font-light leading-relaxed">
              <p>
                Sou a Teresa, fundadora da MiTé, um espaço dedicado à estética facial e ao cuidado individualizado, criado em 2024.
              </p>
              <p>
                Mais do que procedimentos, o meu trabalho nasce da atenção ao detalhe e da necessidade que identifiquei ao longo do tempo: muitas clientes não se reviam nos resultados da estética tradicional. Foi aí que surgiu a MiTé - com um foco real na saúde da pele, na naturalidade e na personalização de cada tratamento.
              </p>
              <p>
                Aqui, cada rosto é único e cada atendimento é um momento pensado exclusivamente para ti. Acredito que antes de qualquer técnica, é essencial olhar, perceber e ouvir verdadeiramente cada cliente.
              </p>
              <p>
                Especializo-me em micropigmentação de sobrancelhas e lábios, tratamentos faciais, recuperação de sobrancelhas e cuidados de pele, sempre com o objetivo de realçar a tua beleza natural, nunca de a transformar.
              </p>
              <p>
                A MiTé é para quem procura mais do que estética: é para quem quer parar, cuidar de si e voltar a sentir-se confiante na sua própria pele.
              </p>
            </div>

            {/* Certifications */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-[var(--warm-cappuccino)] p-6 rounded-lg hover:border-[var(--caramel-roast)] transition-all duration-300 hover:shadow-lg"
                >
                  <div className="text-[var(--caramel-roast)] mb-3">{cert.icon}</div>
                  <div className="text-sm font-medium text-[var(--espresso-shot)] mb-1">
                    {cert.title}
                  </div>
                  <div className="text-xs font-light text-[var(--mocha-bean)]">
                    {cert.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white text-[var(--mocha-bean)] text-xs font-light tracking-widest uppercase rounded-full mb-4">
            O que me guia
          </span>
          <h3 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl font-light text-[var(--espresso-shot)] mb-6">
            Os meus{' '}
            <span className="italic text-[var(--caramel-roast)] font-normal">valores</span>
          </h3>
          <div className="w-16 h-px bg-[var(--caramel-roast)] mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center bg-white p-10 rounded-lg border-2 border-[var(--warm-cappuccino)] hover:border-[var(--caramel-roast)] transition-all duration-300 hover:shadow-xl"
            >
              <div className="text-[var(--caramel-roast)] mb-6 flex justify-center">
                {value.icon}
              </div>
              <h4 className="font-['Cormorant_Garamond'] text-2xl font-light text-[var(--espresso-shot)] mb-4">
                {value.title}
              </h4>
              <p className="text-sm font-light text-[var(--mocha-bean)] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}