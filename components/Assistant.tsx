import React from 'react';
import { MessageCircle } from 'lucide-react';

export const Assistant: React.FC = () => {
  // WhatsApp URL with pre-filled message
  const whatsappUrl = "https://wa.me/5511976794480?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20curso%20de%20mec%C3%A2nica%20de%20automobilismo.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end group">
        {/* Tooltip hint */}
        <div className="mb-2 mr-2 bg-neutral-900 border border-neutral-700 text-white text-xs font-bold px-3 py-2 rounded shadow-xl translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            Fale com a equipe agora
        </div>

        {/* WhatsApp Button */}
        <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#128C7E] rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 border-2 border-white/10"
            aria-label="Atendimento via WhatsApp"
        >
            <MessageCircle className="text-white w-8 h-8" strokeWidth={2.5} />
            
            {/* Notification Dot */}
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 border-2 border-black"></span>
            </span>
        </a>
    </div>
  );
};