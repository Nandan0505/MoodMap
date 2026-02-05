import { motion } from 'framer-motion';
import { Place, BANGALORE_CENTER, MoodType, getMoodConfig } from '@/data/mockPlaces';
import { Star, MapPin } from 'lucide-react';
import { useState } from 'react';

interface MapViewProps {
  places: Place[];
  mood: MoodType;
}

export const MapView = ({ places, mood }: MapViewProps) => {
  const config = getMoodConfig(mood);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Calculate position on map (simple projection for nearby places)
  const getMarkerPosition = (place: Place) => {
    const latDiff = place.lat - BANGALORE_CENTER.lat;
    const lngDiff = place.lng - BANGALORE_CENTER.lng;
    
    // Scale to fit in container (approx 3km range)
    const scale = 100;
    const x = 50 + lngDiff * scale;
    const y = 50 - latDiff * scale;
    
    return {
      left: `${Math.min(95, Math.max(5, x))}%`,
      top: `${Math.min(90, Math.max(10, y))}%`,
    };
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative h-64 md:h-80 rounded-2xl overflow-hidden glass-card border-white/10 bg-gradient-to-br from-primary/5 to-mood-work/10"
    >
      {/* Map background with grid */}
      <div className="absolute inset-0">
        {/* Simple map grid lines */}
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        
        {/* Center marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-4 h-4 rounded-full bg-primary/30 animate-pulse" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
        </div>
        
        {/* "You are here" label */}
        <div className="absolute left-1/2 top-1/2 translate-x-2 -translate-y-1 text-xs font-medium text-muted-foreground whitespace-nowrap">
          You are here
        </div>
      </div>
      
      {/* Place markers */}
      {places.map((place, index) => {
        const position = getMarkerPosition(place);
        const isSelected = selectedPlace?.id === place.id;
        
        return (
          <motion.button
            key={place.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.05, type: "spring" }}
            whileHover={{ scale: 1.2 }}
            className="absolute z-20 transition-all duration-200 hover:z-30"
            style={{
              ...position,
              transform: 'translate(-50%, -100%)',
              animationDelay: `${index * 0.05}s`,
            }}
            onClick={() => setSelectedPlace(isSelected ? null : place)}
          >
            <div
              className="relative"
              style={{
                filter: isSelected ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
              }}
            >
              {/* Marker pin shape */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{
                  background: config.color,
                  boxShadow: isSelected ? `0 0 0 3px rgba(255,255,255,0.5), 0 0 0 5px ${config.color}` : 'none',
                }}
              >
                {config.emoji}
              </div>
              {/* Pin point */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: '6px solid transparent',
                  borderRight: '6px solid transparent',
                  borderTop: `8px solid ${config.color}`,
                }}
              />
            </div>
          </motion.button>
        );
      })}
      
      {/* Selected place popup */}
      {selectedPlace && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 glass-card p-3 shadow-lg z-40"
          onClick={() => setSelectedPlace(null)}
        >
          <div className="flex gap-3">
            <img
              src={selectedPlace.imageUrl}
              alt={selectedPlace.name}
              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground truncate">{selectedPlace.name}</h3>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs text-muted-foreground">
                  {selectedPlace.rating} • {selectedPlace.distance} km away
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className={`text-xs font-medium ${selectedPlace.isOpen ? 'text-mood-budget' : 'text-destructive'}`}>
                  {selectedPlace.isOpen ? 'Open now' : 'Closed'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Map legend */}
      <div className="absolute top-3 right-3 glass-card px-3 py-2 shadow-sm">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ background: config.color }}
          />
          <span>{places.length} places</span>
        </div>
      </div>
    </motion.div>
  );
};
