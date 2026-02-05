import { motion } from 'framer-motion';
import { Place } from '@/data/mockPlaces';
import { Star, Wifi, MapPin } from 'lucide-react';

interface PlaceCardProps {
  place: Place;
  index: number;
}

export const PlaceCard = ({ place, index }: PlaceCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < Math.floor(rating)
            ? 'fill-amber-400 text-amber-400'
            : i < rating
            ? 'fill-amber-400/50 text-amber-400'
            : 'text-muted-foreground/30'
        }`}
      />
    ));
  };

  const renderPriceLevel = (level: number) => {
    return Array.from({ length: 4 }, (_, i) => (
      <span
        key={i}
        className={`text-sm font-medium ${
          i < level ? 'price-active' : 'price-inactive'
        }`}
      >
        ₹
      </span>
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="place-card flex gap-4"
    >
      <div className="relative flex-shrink-0 border border-white/10 rounded-xl overflow-hidden">
        <img
          src={place.imageUrl}
          alt={place.name}
          className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl"
        />
        {place.hasWifi && (
          <div className="absolute -top-1 -right-1 bg-mood-work text-white p-1 rounded-full">
            <Wifi className="w-3 h-3" />
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-foreground truncate">{place.name}</h3>
          <span
            className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
              place.isOpen ? 'status-open' : 'status-closed'
            }`}
          >
            {place.isOpen ? 'Open' : 'Closed'}
          </span>
        </div>
        
        <div className="flex items-center gap-1 mt-1">
          {renderStars(place.rating)}
          <span className="text-sm text-muted-foreground ml-1">
            {place.rating} ({place.reviews.toLocaleString()})
          </span>
        </div>
        
        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{place.distance} km</span>
          </div>
          <div className="flex items-center">
            {renderPriceLevel(place.priceLevel)}
          </div>
        </div>
        
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {place.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-white/10 text-muted-foreground text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
