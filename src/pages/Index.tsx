import { useState } from 'react';
import { MoodSelector } from '@/components/MoodSelector';
import { ResultsView } from '@/components/ResultsView';
import { MoodType, mockPlaces, filterPlacesByMood } from '@/data/mockPlaces';

const Index = () => {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);

  const handleSelectMood = (mood: MoodType) => {
    setSelectedMood(mood);
  };

  const handleBack = () => {
    setSelectedMood(null);
  };

  if (selectedMood) {
    const filteredPlaces = filterPlacesByMood(mockPlaces, selectedMood);
    return (
      <ResultsView
        mood={selectedMood}
        places={filteredPlaces}
        onBack={handleBack}
      />
    );
  }

  return <MoodSelector onSelectMood={handleSelectMood} />;
};

export default Index;
