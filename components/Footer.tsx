import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-neutral-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <Logo className="scale-125 mb-8 md:mb-0" />
          <div className="flex gap-8">
            <a href="https://www.instagram.com/mechanicracingcar?utm_source=qr&igsh=dDRvNWIyZ2kzMWNp" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 uppercase tracking-widest text-xs font-bold transition-colors">
              Instagram
            </a>
            <a href="https://youtube.com/@mechanicracingcar.podcast?si=yqG0t2UbuE_CCEY3" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 uppercase tracking-widest text-xs font-bold transition-colors">
              Youtube
            </a>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between text-neutral-600 text-sm">
          <p>© 2025 Mechanic Racing Car. Todos os direitos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};