
import React from 'react';

interface TranceModeProps {
  secondsLeft: number;
}

const TranceMode: React.FC<TranceModeProps> = ({ secondsLeft }) => {
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-black text-white transition-colors duration-1000">
      {/* Background Breathing Effect */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[80vw] h-[80vw] max-w-2xl max-h-2xl rounded-full bg-emerald-900/20 blur-3xl breathe-effect" />
      </div>

      <div className="z-10 text-center">
        <div className="font-mono text-8xl md:text-[12rem] font-light tracking-tighter opacity-80 select-none">
          {formatTime(secondsLeft)}
        </div>
        
        <p className="mt-8 text-neutral-500 font-light tracking-[0.3em] uppercase text-sm animate-pulse">
          Prepárate para la pausa
        </p>
      </div>

      <div className="absolute bottom-12 left-0 right-0 text-center z-10">
        <p className="text-neutral-700 text-xs font-light uppercase tracking-widest">
          Modo Trance Activo • No interrumpir
        </p>
      </div>
    </div>
  );
};

export default TranceMode;
