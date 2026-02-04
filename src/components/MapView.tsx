import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Place, BANGALORE_CENTER, MoodType, getMoodConfig } from '@/data/mockPlaces';
import { Star } from 'lucide-react';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapViewProps {
  places: Place[];
  mood: MoodType;
}

// Custom marker icon based on mood
const createMoodIcon = (mood: MoodType) => {
  const config = getMoodConfig(mood);
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background: ${config.color};
        width: 36px;
        height: 36px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        border: 3px solid white;
      ">
        <span style="transform: rotate(45deg); font-size: 16px;">${config.emoji}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

// Component to recenter map when places change
const MapUpdater = ({ places }: { places: Place[] }) => {
  const map = useMap();
  
  useEffect(() => {
    if (places.length > 0) {
      const bounds = L.latLngBounds(places.map(p => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [places, map]);
  
  return null;
};

export const MapView = ({ places, mood }: MapViewProps) => {
  const moodIcon = createMoodIcon(mood);

  return (
    <div className="h-64 md:h-80 rounded-2xl overflow-hidden shadow-card animate-fade-up">
      <MapContainer
        center={[BANGALORE_CENTER.lat, BANGALORE_CENTER.lng]}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater places={places} />
        {places.map((place) => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={moodIcon}
          >
            <Popup>
              <div className="min-w-[180px]">
                <img
                  src={place.imageUrl}
                  alt={place.name}
                  className="w-full h-20 object-cover rounded-lg mb-2"
                />
                <h3 className="font-bold text-sm">{place.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs">{place.rating} • {place.distance} km</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
