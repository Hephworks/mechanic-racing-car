import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const features = [
    "Sede própria com infraestrutura de competition",
    "Área de treinamento equipada simulando pitlane",
    "Carro real de Stock Car disponível para prática",
    "Professores com experiência em categorias profissionais"
  ];

  // Using the provided Google Drive image ID
  const imageUrl = "https://drive.google.com/thumbnail?id=1pCC37-NLO6R8jpH-Q1B1KUbsmKoVW-z9&sz=w1000";

  return (
    <section id="escola" className="relative py-24 bg-race-dark overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-[0.2em] mb-2">Sobre a Escola</h2>
            <h3 className="text-4xl md:text-5xl font-display italic uppercase text-white mb-6">
              A Primeira Escola Especializada do <span className="text-blue-600">Brasil</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              A <strong className="text-white">Mechanic Racing Car</strong> não é apenas um curso de mecânica. É um ambiente imersivo focado em formar profissionais prontos para a pressão e a precisão exigidas no automobilismo de alto nível.
            </p>

            <ul className="space-y-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <span className="text-gray-300 font-sans text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image/Visual */}
          <div className="lg:w-1/2 relative">
             <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-blue-600 transform skew-x-12 opacity-20 blur-2xl"></div>
             {/* Updated Image from Google Drive */}
             <img 
               src={imageUrl}
               alt="Carro de Stock Car na Mechanic Racing Car" 
               className="relative z-10 w-full rounded-lg border-2 border-white/10 shadow-2xl transform -skew-x-6 hover:skew-x-0 transition-transform duration-500"
             />
             {/* Badge */}
             <div className="absolute -bottom-6 -right-6 bg-black border border-white/20 p-6 transform skew-x-6 shadow-xl z-20">
                <span className="block text-4xl font-display text-white">#1</span>
                <span className="text-xs text-gray-400 uppercase tracking-widest">Em Formação<br/>Profissional</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};