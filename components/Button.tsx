import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon, className = '', ...props }) => {
  const baseStyles = "relative px-8 py-3 font-display uppercase tracking-wider text-sm transition-all duration-300 transform -skew-x-12 group overflow-hidden border-2";
  
  const variants = {
    primary: "bg-red-600 border-red-600 text-white hover:bg-red-700 hover:border-red-700 hover:shadow-[0_0_20px_rgba(220,38,38,0.6)]",
    secondary: "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 hover:border-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]",
    outline: "bg-transparent border-white/30 text-white hover:border-white hover:bg-white/10",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {/* Skew fix for text */}
      <div className="flex items-center justify-center gap-2 transform skew-x-12">
        {children}
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      
      {/* Shine effect */}
      <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
    </button>
  );
};