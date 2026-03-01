import React, { useState, useCallback } from 'react';
import Landing from './components/Landing';
import MemoryPage from './components/MemoryPage';
import Guestbook from './components/Guestbook';
import { MEMORIES } from './constants';
import { AppState } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [currentMemoryIndex, setCurrentMemoryIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev' | null>(null);

  const startJourney = useCallback(() => {
    setAppState(AppState.READING);
    setCurrentMemoryIndex(0);
    setDirection('next');
  }, []);

  const handleNext = useCallback(() => {
    if (currentMemoryIndex < MEMORIES.length - 1) {
      setDirection('next');
      // Use setTimeout to allow state to flush if needed, though in React concurrent mode this is usually immediate enough
      // For this simple app, setting index immediately works.
      setCurrentMemoryIndex(prev => prev + 1);
    } else {
      setAppState(AppState.GUESTBOOK);
    }
  }, [currentMemoryIndex]);

  const handlePrev = useCallback(() => {
    if (currentMemoryIndex > 0) {
      setDirection('prev');
      setCurrentMemoryIndex(prev => prev - 1);
    } else {
      setAppState(AppState.LANDING);
    }
  }, [currentMemoryIndex]);

  const handleSkip = useCallback(() => {
    setAppState(AppState.GUESTBOOK);
  }, []);

  const handleRestart = useCallback(() => {
    setAppState(AppState.LANDING);
    setCurrentMemoryIndex(0);
    setDirection(null);
  }, []);

  // Render Logic
  if (appState === AppState.LANDING) {
    return <Landing onStart={startJourney} />;
  }

  if (appState === AppState.GUESTBOOK) {
    return <Guestbook onRestart={handleRestart} />;
  }

  // AppState.READING
  const currentMemory = MEMORIES[currentMemoryIndex];
  
  return (
    <MemoryPage 
      key={currentMemoryIndex} // Important: Force re-render to trigger animation
      data={currentMemory}
      direction={direction}
      onNext={handleNext}
      onPrev={handlePrev}
      onSkip={handleSkip}
      isFirst={currentMemoryIndex === 0}
      isLast={currentMemoryIndex === MEMORIES.length - 1}
    />
  );
}

export default App;