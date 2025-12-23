import React from 'react';
import { BookOpen, Wrench, Flag } from 'lucide-react';

const modules = [
  {
    icon: <BookOpen className="w-8 h-8 text-white" />,
    title: "Módulo 1: Teoria Profissional",
    color: "from-neutral-800 to-neutral-900",
    accent: "border-gray-700",
    items: [
      "Fundamentos da mecânica de competição",
      "Segurança em pista e paddock",
      "Sistemas: Motor, Suspensão, Freio, Direção",
      "Eletrônica embarcada básica",
      "Aerodinâmica aplicada ao automobilismo"
    ]
  },
  {
    icon: <Wrench className="w-8 h-8 text-white" />,
    title: "Módulo 2: Prática Intensiva",
    color: "from-blue-900/40 to-black",
    accent: "border-blue-600",
    items: [
      "Pitstop real (troca de pneus, reabastecimento)",
      "Regulagem de asa e apêndices",
      "Setup e ajuste fino de suspensão",
      "Checklist pré e pós-corrida",
      "Leitura básica de Telemetria"
    ]
  },
  {
    icon: <Flag className="w-8 h-8 text-white" />,
    title: "Módulo 3: Experiência na Pista",
    color: "from-red-900/40 to-black",
    accent: "border-red-600",
    items: [
      "Simulação de final de semana de corrida",
      "Treino em ambiente real (Sede Própria)",
      "Exercícios práticos no Carro de Stock Car",
      "Trabalho em equipe e rádio",
      "Resolução de problemas sob pressão"
    ]
  }
];

export const Curriculum: React.FC = () => {
  return (
    <section id="treinamento" className="relative py-24 bg-black overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-carbon-pattern opacity-40"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-sm">O Treinamento Completo</span>
            <h2 className="text-4xl md:text-6xl font-display uppercase italic text-white mt-2">
              Do Básico ao <span className="text-outline-white">Podium</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((mod, index) => (
              <div 
                key={index}
                className={`relative group p-1 rounded-2xl bg-gradient-to-b ${mod.color} overflow-hidden hover:-translate-y-2 transition-transform duration-300`}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                
                <div className={`h-full bg-neutral-900/80 backdrop-blur-sm p-8 rounded-xl border-t-4 ${mod.accent}`}>
                    <div className="mb-6 inline-flex p-3 rounded-lg bg-white/5 border border-white/10 shadow-lg">
                        {mod.icon}
                    </div>
                    
                    <h3 className="text-2xl font-display uppercase italic text-white mb-6 min-h-[64px] flex items-center">
                        {mod.title}
                    </h3>

                    <ul className="space-y-3">
                        {mod.items.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                                <span className="mr-2 text-red-500 font-bold">/</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
};