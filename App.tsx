
import React, { useState, useEffect, useCallback } from 'react';
import TranceMode from './components/TranceMode';
import AirMode from './components/AirMode';

const TOTAL_SECONDS = 300; // 5 minutes

const App: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState<number>(TOTAL_SECONDS);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      setIsFinished(true);
      return;
    }

    const timerId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [secondsLeft]);

  return (
    <main className="w-full h-screen relative overflow-hidden">
      {!isFinished ? (
        <TranceMode secondsLeft={secondsLeft} />
      ) : (
        <AirMode />
      )}
    </main>
  );
};

export default App;
