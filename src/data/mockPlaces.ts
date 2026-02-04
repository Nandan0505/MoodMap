export type MoodType = 'work' | 'date' | 'quick' | 'budget';

export interface Place {
  id: string;
  name: string;
  type: 'cafe' | 'restaurant' | 'fast-food';
  rating: number;
  reviews: number;
  distance: number; // in km
  priceLevel: 1 | 2 | 3 | 4;
  isOpen: boolean;
  hasWifi: boolean;
  imageUrl: string;
  lat: number;
  lng: number;
  tags: string[];
}

// Bangalore center coordinates
export const BANGALORE_CENTER = {
  lat: 12.9716,
  lng: 77.5946
};

// Generate a position near Bangalore center
const generateNearbyCoords = (distanceKm: number): { lat: number; lng: number } => {
  const angle = Math.random() * 2 * Math.PI;
  const latOffset = (distanceKm / 111) * Math.cos(angle);
  const lngOffset = (distanceKm / (111 * Math.cos(BANGALORE_CENTER.lat * Math.PI / 180))) * Math.sin(angle);
  return {
    lat: BANGALORE_CENTER.lat + latOffset,
    lng: BANGALORE_CENTER.lng + lngOffset
  };
};

export const mockPlaces: Place[] = [
  // Work-friendly cafes
  {
    id: '1',
    name: 'Third Wave Coffee',
    type: 'cafe',
    rating: 4.5,
    reviews: 328,
    distance: 0.3,
    priceLevel: 2,
    isOpen: true,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
    ...generateNearbyCoords(0.3),
    tags: ['work', 'quiet', 'wifi']
  },
  {
    id: '2',
    name: 'Matteo Coffea',
    type: 'cafe',
    rating: 4.3,
    reviews: 215,
    distance: 0.6,
    priceLevel: 3,
    isOpen: true,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
    ...generateNearbyCoords(0.6),
    tags: ['work', 'premium', 'wifi']
  },
  {
    id: '3',
    name: 'Blue Tokai Roasters',
    type: 'cafe',
    rating: 4.6,
    reviews: 456,
    distance: 0.8,
    priceLevel: 2,
    isOpen: true,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    ...generateNearbyCoords(0.8),
    tags: ['work', 'specialty', 'wifi']
  },
  {
    id: '4',
    name: 'Starbucks Reserve',
    type: 'cafe',
    rating: 4.2,
    reviews: 890,
    distance: 1.2,
    priceLevel: 3,
    isOpen: true,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=400',
    ...generateNearbyCoords(1.2),
    tags: ['work', 'chain', 'wifi']
  },
  {
    id: '5',
    name: 'Dialogues Cafe',
    type: 'cafe',
    rating: 4.4,
    reviews: 178,
    distance: 1.5,
    priceLevel: 2,
    isOpen: false,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400',
    ...generateNearbyCoords(1.5),
    tags: ['work', 'cozy', 'wifi']
  },

  // Date spots
  {
    id: '6',
    name: 'The Fatty Bao',
    type: 'restaurant',
    rating: 4.5,
    reviews: 567,
    distance: 0.9,
    priceLevel: 3,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    ...generateNearbyCoords(0.9),
    tags: ['date', 'asian', 'romantic']
  },
  {
    id: '7',
    name: 'Olive Beach',
    type: 'restaurant',
    rating: 4.6,
    reviews: 423,
    distance: 2.1,
    priceLevel: 4,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
    ...generateNearbyCoords(2.1),
    tags: ['date', 'mediterranean', 'upscale']
  },
  {
    id: '8',
    name: 'Smoke House Deli',
    type: 'restaurant',
    rating: 4.4,
    reviews: 389,
    distance: 1.3,
    priceLevel: 3,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400',
    ...generateNearbyCoords(1.3),
    tags: ['date', 'european', 'cozy']
  },
  {
    id: '9',
    name: 'Toit Brewpub',
    type: 'restaurant',
    rating: 4.3,
    reviews: 1205,
    distance: 1.8,
    priceLevel: 3,
    isOpen: true,
    hasWifi: true,
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
    ...generateNearbyCoords(1.8),
    tags: ['date', 'brewery', 'casual']
  },
  {
    id: '10',
    name: 'Caperberry',
    type: 'restaurant',
    rating: 4.7,
    reviews: 234,
    distance: 2.5,
    priceLevel: 4,
    isOpen: false,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
    ...generateNearbyCoords(2.5),
    tags: ['date', 'fine-dining', 'romantic']
  },

  // Quick bites
  {
    id: '11',
    name: 'Truffles',
    type: 'fast-food',
    rating: 4.4,
    reviews: 2345,
    distance: 0.4,
    priceLevel: 2,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    ...generateNearbyCoords(0.4),
    tags: ['quick', 'burgers', 'popular']
  },
  {
    id: '12',
    name: 'Vidyarthi Bhavan',
    type: 'fast-food',
    rating: 4.5,
    reviews: 3456,
    distance: 0.5,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400',
    ...generateNearbyCoords(0.5),
    tags: ['quick', 'dosa', 'iconic']
  },
  {
    id: '13',
    name: 'Meghana Foods',
    type: 'fast-food',
    rating: 4.3,
    reviews: 1890,
    distance: 0.7,
    priceLevel: 2,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    ...generateNearbyCoords(0.7),
    tags: ['quick', 'biryani', 'andhra']
  },
  {
    id: '14',
    name: 'Rameshwaram Cafe',
    type: 'fast-food',
    rating: 4.6,
    reviews: 4567,
    distance: 0.8,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
    ...generateNearbyCoords(0.8),
    tags: ['quick', 'south-indian', 'trending']
  },
  {
    id: '15',
    name: 'Empire Restaurant',
    type: 'fast-food',
    rating: 4.2,
    reviews: 2100,
    distance: 0.9,
    priceLevel: 2,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1633321702518-7459b7c0c1a7?w=400',
    ...generateNearbyCoords(0.9),
    tags: ['quick', 'kebabs', '24-hours']
  },

  // Budget friendly
  {
    id: '16',
    name: 'CTR (Central Tiffin Room)',
    type: 'fast-food',
    rating: 4.4,
    reviews: 5678,
    distance: 1.1,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
    ...generateNearbyCoords(1.1),
    tags: ['budget', 'breakfast', 'local']
  },
  {
    id: '17',
    name: 'Darshini',
    type: 'fast-food',
    rating: 3.8,
    reviews: 890,
    distance: 0.2,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400',
    ...generateNearbyCoords(0.2),
    tags: ['budget', 'quick-service', 'local']
  },
  {
    id: '18',
    name: 'Brahmin Coffee Bar',
    type: 'cafe',
    rating: 4.1,
    reviews: 2340,
    distance: 1.4,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    ...generateNearbyCoords(1.4),
    tags: ['budget', 'filter-coffee', 'heritage']
  },
  {
    id: '19',
    name: 'Maiya\'s',
    type: 'fast-food',
    rating: 3.9,
    reviews: 1567,
    distance: 0.6,
    priceLevel: 1,
    isOpen: true,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400',
    ...generateNearbyCoords(0.6),
    tags: ['budget', 'thali', 'vegetarian']
  },
  {
    id: '20',
    name: 'Veena Stores',
    type: 'fast-food',
    rating: 4.2,
    reviews: 3456,
    distance: 1.8,
    priceLevel: 1,
    isOpen: false,
    hasWifi: false,
    imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    ...generateNearbyCoords(1.8),
    tags: ['budget', 'khara-bath', 'morning']
  }
];

// Filter functions for each mood
export const filterPlacesByMood = (places: Place[], mood: MoodType): Place[] => {
  switch (mood) {
    case 'work':
      return places.filter(p => p.type === 'cafe' && p.rating > 3.5 && p.hasWifi);
    case 'date':
      return places.filter(p => p.type === 'restaurant' && p.rating > 4.0 && p.priceLevel >= 3);
    case 'quick':
      return places.filter(p => p.type === 'fast-food' && p.distance < 1);
    case 'budget':
      return places.filter(p => p.priceLevel === 1 && p.rating > 3.0);
    default:
      return places;
  }
};

export const getMoodConfig = (mood: MoodType) => {
  const configs = {
    work: {
      emoji: '💼',
      label: 'Work',
      description: 'Cafes with WiFi & good vibes',
      className: 'mood-work',
      color: 'hsl(220, 80%, 55%)'
    },
    date: {
      emoji: '💕',
      label: 'Date',
      description: 'Romantic spots for two',
      className: 'mood-date',
      color: 'hsl(340, 75%, 55%)'
    },
    quick: {
      emoji: '⚡',
      label: 'Quick Bite',
      description: 'Fast food nearby',
      className: 'mood-quick',
      color: 'hsl(30, 90%, 55%)'
    },
    budget: {
      emoji: '💰',
      label: 'Budget',
      description: 'Great value for money',
      className: 'mood-budget',
      color: 'hsl(145, 65%, 42%)'
    }
  };
  return configs[mood];
};
