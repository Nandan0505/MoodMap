import { Place } from '@/data/mockPlaces';
import { PlaceCard } from './PlaceCard';

interface PlacesListProps {
  places: Place[];
}

export const PlacesList = ({ places }: PlacesListProps) => {
  if (places.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-4">😕</div>
        <h3 className="text-lg font-semibold text-foreground">No places found</h3>
        <p className="text-muted-foreground text-sm">Try a different mood</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      {places.map((place, index) => (
        <PlaceCard key={place.id} place={place} index={index} />
      ))}
    </div>
  );
};
