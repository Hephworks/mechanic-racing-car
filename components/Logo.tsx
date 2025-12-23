import React, { useState } from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [error, setError] = useState(false);
  
  // Using the thumbnail endpoint with high resolution (sz=w1000) is often more reliable for embedding
  // than the export=view endpoint which can hit rate limits or CORS issues.
  const logoUrl = "https://drive.google.com/thumbnail?id=1MnDy-i2icBCCCjwRFFyoBb7FmQpMwqvz&sz=w1000";

  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        {/* Fallback Text Logo if image fails */}
        <div className="flex flex-col items-center leading-none select-none">
            <div className="relative">
                <span className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-white z-10 relative">
                    <span className="text-red-600 text-5xl md:text-6xl absolute -left-4 -top-1" style={{clipPath: 'polygon(0 0, 100% 0, 60% 100%, 0% 100%)'}}>M</span>
                    <span className="ml-8 text-blue-600">M</span>echanic
                </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
                <span className="text-xs md:text-sm font-sans tracking-[0.3em] text-white font-bold uppercase">
                    Racing Car
                </span>
                <div className="h-0.5 w-8 bg-gradient-to-r from-red-600 to-blue-600"></div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <img 
      src={logoUrl} 
      alt="Mechanic Racing Car" 
      className={`h-14 md:h-20 w-auto object-contain ${className}`}
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
};