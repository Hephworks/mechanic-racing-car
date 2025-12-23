import React from 'react';
import { Home, Settings, ShieldCheck, Wrench } from 'lucide-react';

export const StructureSection: React.FC = () => {
  const items = [
    { icon: Home, label: "Salas de aula equipadas" },
    { icon: Settings, label: "Área prática estilo Pitlane" },
    { icon: Wrench, label: "Ferramentas de Competição" },
    { icon: ShieldCheck, label: "Segurança e Supervisão" },
  ];

  return (
    <section id="estrutura" className="py-20 bg-neutral-900 border-t border-neutral-800">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                <h2 className="text-3xl font-display uppercase italic text-white mb-6 md:mb-0">
                    Estrutura de <span className="text-red-600">Ponta</span>
                </h2>
                <div className="h-1 flex-1 bg-neutral-800 ml-8 hidden md:block"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {items.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center p-6 bg-black rounded-lg border border-neutral-800 hover:border-white/20 transition-colors">
                        <div className="mb-4 text-red-600 w-8 h-8">
                            <item.icon size={32} />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-wide text-gray-300">{item.label}</span>
                    </div>
                ))}
                
                {/* Special Highlight Item */}
                <div className="col-span-2 md:col-span-4 mt-6 p-8 bg-gradient-to-r from-blue-900/20 to-transparent border-l-4 border-blue-600 rounded">
                    <div className="flex items-center gap-6">
                        <div className="hidden md:block text-5xl font-display text-blue-600/50">V8</div>
                        <div>
                            <h3 className="text-xl font-bold text-white uppercase mb-1">Carro Real de Stock Car</h3>
                            <p className="text-gray-400 text-sm">Disponível em tempo integral para exercícios práticos dos alunos.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};