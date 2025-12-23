import React from 'react';

const categories = [
  { name: "Stock Pro Series", id: "1jyUJb2JR9fvHNhOBiKuRk1x7GoQZG7O0" },
  { name: "Stock Series", id: "1ZBQ4T_9TtbJbcoqtbY_brzcOOyqiPV9T" },
  { name: "Fórmula 4", id: "1LdPGBL45tjdfKZLNK7_yZWPht9SA4yaH" },
  { name: "Endurance", id: "1v6O0nWA6Ys0431KZi3wMUlHzTq7pvXmu" },
  { name: "Turismo Nacional", id: "1p0P_chZYQT_AFBjYYb7mONVmMyPEi6Yj" },
];

export const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-neutral-950 border-y border-neutral-800 overflow-hidden relative">
       <style>{`
         @keyframes marquee {
           0% { transform: translateX(0); }
           100% { transform: translateX(-50%); }
         }
         .animate-marquee {
           display: flex;
           width: max-content;
           animation: marquee 30s linear infinite;
         }
         .animate-marquee:hover {
           animation-play-state: paused;
         }
       `}</style>
       
       <div className="container mx-auto px-6 mb-16 text-center">
          <h2 className="text-2xl md:text-3xl font-display uppercase italic text-white max-w-4xl mx-auto leading-relaxed">
            Cursos específicos para atender diversas categorias do <span className="text-red-600">automobilismo brasileiro</span>
          </h2>
       </div>

       {/* Carousel Container */}
       <div className="relative w-full overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none"></div>

          <div className="animate-marquee flex gap-20 px-10 items-center">
              {/* Render strictly enough duplicates to ensure smooth looping on large screens */}
              {[...categories, ...categories, ...categories, ...categories].map((cat, idx) => (
                  <div 
                    key={idx} 
                    className="w-48 h-28 flex items-center justify-center p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
                  >
                     <img
                       src={`https://drive.google.com/thumbnail?id=${cat.id}&sz=w800`}
                       alt={cat.name}
                       className="max-h-full max-w-full object-contain filter brightness-100 hover:brightness-110"
                       title={cat.name}
                     />
                  </div>
              ))}
          </div>
       </div>
    </section>
  );
};