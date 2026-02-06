
import React, { useState, useEffect, useCallback } from 'react';
import TranceMode from './components/TranceMode';
import AirMode from './components/AirMode';
import airePuroImage from './img/AirePuro.jpg';

const TOTAL_SECONDS = 300; // 5 minutes
const PREVIEW_DURATION = 3000; // 3 seconds for image preview

const App: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState<number>(TOTAL_SECONDS);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [showPreview, setShowPreview] = useState<boolean>(true);

  useEffect(() => {
    if (showPreview) {
      const previewTimer = setTimeout(() => {
        setShowPreview(false);
      }, PREVIEW_DURATION);
      return () => clearTimeout(previewTimer);
    }
  }, [showPreview]);

  useEffect(() => {
    if (showPreview || secondsLeft <= 0) {
      if (secondsLeft <= 0) {
        setIsFinished(true);
      }
      return;
    }

    const timerId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [secondsLeft, showPreview]);

  return (
    <main className="w-full h-screen relative overflow-hidden">
      {showPreview ? (
        <div className="flex flex-col items-center justify-center h-full w-full bg-black">
          <img 
            src={airePuroImage} 
            alt="Aire Puro - Actividad de respiración" 
            className="max-w-full max-h-full object-contain"
          />
          <p className="absolute bottom-12 text-white text-lg font-light animate-pulse">
            Preparando tu sesión de respiración...
          </p>
        </div>
      ) : !isFinished ? (
        <TranceMode secondsLeft={secondsLeft} />
      ) : (
        <AirMode />
      )}
    </main>
  );
};

export default App;
