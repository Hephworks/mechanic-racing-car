import React from 'react';

export const FAQ: React.FC = () => {
  const questions = [
    { q: "Preciso ter experiência prévia?", a: "Não. Temos turmas desenhadas especificamente para iniciantes que nunca mexeram em um carro, até módulos avançados." },
    { q: "Recebo certificado?", a: "Sim, ao concluir o curso você recebe um certificado oficial homologado pela Mechanic Racing Car, reconhecido no mercado." },
    { q: "Há limite de idade?", a: "Aceitamos alunos a partir de 16 anos (com autorização do responsável) ou 18+ sem necessidade de autorização." },
    { q: "Quanto tempo dura o curso?", a: "A duração varia conforme a modalidade escolhida (intensivo de férias ou regular). Entre em contato para ver a grade atual." },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl font-display uppercase italic text-center text-white mb-12">
          Dúvidas <span className="text-gray-600">Frequentes</span>
        </h2>
        
        <div className="space-y-4">
          {questions.map((item, idx) => (
            <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-red-600/30 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="text-red-600 text-sm">?</span> {item.q}
              </h3>
              <p className="text-gray-400 pl-5 border-l border-neutral-700 ml-1">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};