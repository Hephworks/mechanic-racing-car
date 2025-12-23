import React from 'react';
import { Briefcase, Users } from 'lucide-react';

export const ProfessionalDev: React.FC = () => {
  return (
    <section className="relative py-20 bg-neutral-900 border-y border-neutral-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-5xl font-display uppercase italic text-white">
             Desenvolvimento <span className="text-blue-600">Profissional</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Estágio */}
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left bg-black/40 p-8 rounded-xl border border-white/5 hover:border-blue-600/50 transition-colors">
                <div className="p-4 rounded-full bg-blue-900/20 text-blue-500">
                    <Briefcase size={40} />
                </div>
                <div>
                    <h3 className="text-2xl font-display uppercase italic text-white mb-3">Estágio Incluso</h3>
                    <p className="text-gray-400">
                        Experiência prática garantida em oficinas de competição e equipes parceiras da Mechanic Racing Car. Coloque a mão na massa no mundo real.
                    </p>
                </div>
            </div>

            {/* Visita */}
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left bg-black/40 p-8 rounded-xl border border-white/5 hover:border-red-600/50 transition-colors">
                <div className="p-4 rounded-full bg-red-900/20 text-red-500">
                    <Users size={40} />
                </div>
                <div>
                    <h3 className="text-2xl font-display uppercase italic text-white mb-3">Visita Guiada</h3>
                    <p className="text-gray-400 mb-4">
                        Acesso exclusivo a equipes da <strong className="text-white">Stock Car</strong>. Você conhecerá:
                    </p>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-gray-500">
                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-red-500 rounded-full"></span> Boxes</li>
                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-red-500 rounded-full"></span> Engenharia</li>
                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-red-500 rounded-full"></span> Rotina de Corrida</li>
                        <li className="flex items-center gap-2"><span className="w-1 h-1 bg-red-500 rounded-full"></span> Operação Completa</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};