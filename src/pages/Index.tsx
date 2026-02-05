import { useState } from 'react';
import { AnimatePresence, motion, MotionProps } from 'framer-motion';
import { LandingPage } from '@/components/LandingPage';
import { MoodSelector } from '@/components/MoodSelector';
import { ResultsView } from '@/components/ResultsView';
import { MoodType, mockPlaces, filterPlacesByMood } from '@/data/mockPlaces';
import { forwardRef, ComponentPropsWithoutRef } from 'react';

type Screen = 'landing' | 'mood-selector' | 'results';

const pageVariants = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
};

// Page wrapper component that properly handles refs for AnimatePresence
const PageWrapper = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<typeof motion.div> & MotionProps>(
  (props, ref) => <motion.div ref={ref} {...props} />
);
PageWrapper.displayName = 'PageWrapper';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);

  const handleGetStarted = () => {
    setCurrentScreen('mood-selector');
  };

  const handleSelectMood = (mood: MoodType) => {
    setSelectedMood(mood);
    setCurrentScreen('results');
  };

  const handleBackToMoodSelector = () => {
    setSelectedMood(null);
    setCurrentScreen('mood-selector');
  };

  const handleBackToLanding = () => {
    setCurrentScreen('landing');
  };

  return (
    <AnimatePresence mode="wait">
      {currentScreen === 'landing' && (
        <PageWrapper
          key="landing"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <LandingPage onGetStarted={handleGetStarted} />
        </PageWrapper>
      )}
      
      {currentScreen === 'mood-selector' && (
        <PageWrapper
          key="mood-selector"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <MoodSelector onSelectMood={handleSelectMood} onBack={handleBackToLanding} />
        </PageWrapper>
      )}
      
      {currentScreen === 'results' && selectedMood && (
        <PageWrapper
          key="results"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <ResultsView
            mood={selectedMood}
            places={filterPlacesByMood(mockPlaces, selectedMood)}
            onBack={handleBackToMoodSelector}
          />
        </PageWrapper>
      )}
    </AnimatePresence>
  );
};

export default Index;
