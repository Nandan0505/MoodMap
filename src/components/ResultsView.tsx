import { MoodType, Place, getMoodConfig } from '@/data/mockPlaces';
import { MapView } from './MapView';
import { PlacesList } from './PlacesList';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface ResultsViewProps {
  mood: MoodType;
  places: Place[];
  onBack: () => void;
}

export const ResultsView = ({ mood, places, onBack }: ResultsViewProps) => {
  const config = getMoodConfig(mood);
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-3 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="flex-shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${config.className}`}
            >
              {config.emoji}
            </div>
            <div>
              <h1 className="font-bold text-foreground">{config.label} Mode</h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {places.length} places found
              </p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Content */}
      <main className="flex-1 container max-w-2xl mx-auto">
        <div className="p-4">
          <MapView places={places} mood={mood} />
        </div>
        
        <div className="border-t border-border">
          <PlacesList places={places} />
        </div>
      </main>
    </div>
  );
};
