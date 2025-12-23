import React from 'react';
import { Target, Users, Zap, Award } from 'lucide-react';
import { Button } from './Button';

export const CorporateLectures: React.FC = () => {
  const images = [
    { id: "1vORDxSEyN1LXKn5rxe3nHWIT2GudrYb-", alt: "Palestra Corporativa Mechanic Racing Car 1" },
    { id: "1ayBsBtxhIc0rpj263cGOTO0OlhVylkln", alt: "Palestra Corporativa Mechanic Racing Car 2" }
  ];

  const pillars = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Agilidade & Eficiência",
      desc: "Como a filosofia do Pit Stop de 2 segundos pode otimizar processos internos."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Times de Alta Performance",
      desc: "A sincronia perfeita entre mecânicos, engenheiros e pilotos aplicada ao seu time."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Resolução sob Pressão",
      desc: "Tomada de decisão estratégica em ambientes de altíssima competitividade."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Cultura da Qualidade",
      desc: "Onde o erro zero não é uma meta, mas o requisito básico para a sobrevivência."
    }
  ];

  return (
    <section id="palestras" className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600 rounded-full blur-[150px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Content side */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <span className="text-red-600 font-display italic tracking-[0.3em] uppercase text-sm mb-4 block">Soluções B2B</span>
            <h2 className="text-4xl md:text-5xl font-display uppercase italic text-white mb-6 leading-tight">
              A Mentalidade das <span className="text-blue-600">Pistas</span> nos seus <span className="text-red-600">Negócios</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed italic border-l-2 border-blue-600 pl-6">
              Levamos a precisão, a organização e a disciplina do automobilismo profissional para dentro da sua empresa através de palestras imersivas e workshops de alto impacto.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {pillars.map((pillar, i) => (
                <div key={i} className="group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-neutral-900 border border-white/10 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 transform -skew-x-12">
                       <div className="transform skew-x-12">{pillar.icon}</div>
                    </div>
                    <h4 className="text-white font-display uppercase italic text-sm">{pillar.title}</h4>
                  </div>
                  <p className="text-gray-500 text-sm leading-snug">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <a href="https://wa.me/5511976794480?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20as%20palestras%20corporativas." target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-600/10">
                Consultar Disponibilidade para Empresas
              </Button>
            </a>
          </div>

          {/* Image side */}
          <div className="lg:w-1/2 order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
               <div className="relative group overflow-hidden rounded-2xl transform -skew-x-2">
                 <div className="absolute inset-0 bg-blue-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity"></div>
                 <img 
                   src={`https://drive.google.com/thumbnail?id=${images[0].id}&sz=w800`} 
                   alt={images[0].alt}
                   className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                 />
               </div>
            </div>
            <div className="space-y-4">
               <div className="relative group overflow-hidden rounded-2xl transform -skew-x-2">
                 <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity"></div>
                 <img 
                   src={`https://drive.google.com/thumbnail?id=${images[1].id}&sz=w800`} 
                   alt={images[1].alt}
                   className="w-full h-96 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                 />
               </div>
               <div className="bg-gradient-to-br from-blue-600 to-blue-900 p-6 rounded-2xl transform skew-x-2 shadow-2xl">
                  <p className="text-white font-display italic uppercase text-xs tracking-widest mb-2">Performance Global</p>
                  <p className="text-white/80 text-[10px] leading-tight font-sans">
                    Nossa metodologia extrai o melhor do comportamento humano sob condições extremas.
                  </p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};