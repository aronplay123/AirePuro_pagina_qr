
import React from 'react';

const AirMode: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-white text-black transition-all duration-[2000ms] ease-in-out animate-gradient bg-gradient-to-br from-white via-blue-50 to-emerald-50">
      <div className="text-center px-6">
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-tight mb-4 animate-[fadeIn_2s_ease-out]">
          Sal.
        </h1>
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-tight animate-[fadeIn_3s_ease-out]">
          Respira.
        </h1>
        
        <div className="mt-16 w-16 h-[2px] bg-black mx-auto opacity-30 animate-[widthExpand_2s_ease-in-out]" />
        
        <p className="mt-12 text-lg md:text-xl font-light text-neutral-600 tracking-wide uppercase">
          La pantalla ha terminado. Tu cuerpo necesita aire.
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes widthExpand {
          from { width: 0; }
          to { width: 64px; }
        }
      `}</style>

      <div className="absolute top-8 right-8 text-right opacity-20">
        <span className="text-xs font-mono">ESTADO: OXIGENACIÓN REQUERIDA</span>
      </div>
    </div>
  );
};

export default AirMode;
