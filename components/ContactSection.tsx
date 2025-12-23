import React from 'react';
import { Button } from './Button';
import { MessageCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511976794480?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20curso%20da%20Mechanic%20Racing%20Car.";

  return (
    <section id="matricula" className="relative py-24 bg-gradient-to-b from-neutral-900 to-black">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-neutral-900/80 backdrop-blur-md border border-neutral-700 p-8 md:p-16 rounded-2xl relative overflow-hidden text-center shadow-2xl">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-2 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-600/10 rounded-full blur-[100px]"></div>

          <div className="mb-10">
            <span className="inline-block py-1 px-3 rounded bg-blue-600/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
                Próxima Turma: Inscrições Abertas
            </span>
            <h2 className="text-4xl md:text-6xl font-display uppercase italic text-white mb-4">
              Garanta sua <span className="text-red-600">Vaga</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto">
              Turmas reduzidas para garantir acompanhamento individual e máximo tempo de prática no carro.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
             <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
                <Button className="w-full text-lg px-12 py-4 shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                   Quero Fazer o Treinamento
                </Button>
             </a>
             
             <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
                <Button variant="outline" className="w-full flex items-center justify-center gap-2 border-green-500/50 text-green-500 hover:bg-green-500/10 hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                    <MessageCircle size={20} />
                    Falar com Consultor (WhatsApp)
                </Button>
             </a>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5">
              <h3 className="text-2xl font-display italic text-white mb-2">Faça parte do automobilismo profissional</h3>
              <p className="text-gray-500">A Mechanic Racing Car é a sua porta de entrada para as pistas.</p>
          </div>

        </div>
      </div>
    </section>
  );
};