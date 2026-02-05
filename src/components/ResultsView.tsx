import { motion } from 'framer-motion';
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
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-mood-work/5" />
      
      {/* Header */}
      <header className="sticky top-0 z-10 glass border-b border-white/10">
        <div className="container max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="flex-shrink-0 glass-card w-10 h-10 hover:bg-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 flex items-center gap-3">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mood-card-${mood}`}
            >
              {config.emoji}
            </motion.div>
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
      <main className="relative z-10 flex-1 container max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4"
        >
          <MapView places={places} mood={mood} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="border-t border-white/10"
        >
          <PlacesList places={places} />
        </motion.div>
      </main>
    </div>
  );
};
