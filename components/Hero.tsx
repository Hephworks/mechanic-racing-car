import React from 'react';
import { Button } from './Button';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511976794480?text=Ol%C3%A1%2C%20quero%20me%20tornar%20mec%C3%A2nico%20de%20automobilismo";
  // Using high-res thumbnail endpoint for the Google Drive image
  const heroImageUrl = "https://drive.google.com/thumbnail?id=1pCC37-NLO6R8jpH-Q1B1KUbsmKoVW-z9&sz=w2560";

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImageUrl} 
          alt="Race Car Garage" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/60 to-black"></div>
      </div>

      {/* Decorative Smoke/Fog */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-red-900/20 to-transparent pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row items-center lg:items-end lg:justify-between h-full pb-32 pt-20">
        
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-red-600/50 rounded bg-red-900/20 backdrop-blur-sm mb-4 transform -skew-x-12">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-red-100 font-bold">Vagas Limitadas</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase italic leading-none text-white drop-shadow-2xl">
            Aprenda Mecânica de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-white">
              Automobilismo
            </span> <br />
            Com quem vive as <span className="text-red-600">Pistas</span>
          </h1>
          
          <p className="text-lg lg:text-2xl text-gray-300 max-w-2xl font-light font-sans italic border-l-4 border-red-600 pl-6 my-8">
            A escola definitiva para quem sonha em trabalhar em equipes profissionais de corrida.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 pt-6 justify-center lg:justify-start">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button className="text-lg py-4">
                Quero me tornar mecânico de automobilismo
              </Button>
            </a>
          </div>
        </div>

        {/* Dynamic Stats/Decorations */}
        <div className="hidden lg:block space-y-8 text-right">
           <div className="group">
             <h3 className="text-6xl font-display text-white group-hover:text-red-600 transition-colors duration-300">STOCK CAR</h3>
             <p className="text-sm uppercase tracking-widest text-gray-500">Experiência Real</p>
           </div>
           <div className="group">
             <h3 className="text-6xl font-display text-white group-hover:text-blue-600 transition-colors duration-300">100%</h3>
             <p className="text-sm uppercase tracking-widest text-gray-500">Prática em Box</p>
           </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>

      {/* Diagonal Bottom Cut */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-race-dark clip-speed"></div>
    </section>
  );
};