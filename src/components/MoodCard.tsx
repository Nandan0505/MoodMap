import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MoodType, getMoodConfig } from '@/data/mockPlaces';
import { useState, useRef } from 'react';

interface MoodCardProps {
  mood: MoodType;
  onSelect: (mood: MoodType) => void;
}

const moodImages: Record<MoodType, string> = {
  work: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=120&fit=crop',
  date: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=200&h=120&fit=crop',
  quick: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=120&fit=crop',
  budget: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=200&h=120&fit=crop',
};

const moodDetails: Record<MoodType, { features: string[]; places: string }> = {
  work: {
    features: ['Free WiFi', 'Power outlets', 'Quiet ambiance'],
    places: '5 cafes nearby',
  },
  date: {
    features: ['Romantic setting', 'Great reviews', 'Premium dining'],
    places: '5 restaurants nearby',
  },
  quick: {
    features: ['Fast service', 'Nearby spots', 'Grab & go'],
    places: '5 places nearby',
  },
  budget: {
    features: ['Wallet friendly', 'Good ratings', 'Local favorites'],
    places: '5 spots nearby',
  },
};

const patternStyles: Record<MoodType, React.CSSProperties> = {
  work: {
    backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 2px, transparent 2px),
                       radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 3px, transparent 3px)`,
    backgroundSize: '30px 30px, 50px 50px',
  },
  date: {
    backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
    backgroundSize: '40px 40px',
  },
  quick: {
    backgroundImage: `linear-gradient(45deg, rgba(255,255,255,0.08) 25%, transparent 25%),
                       linear-gradient(-45deg, rgba(255,255,255,0.08) 25%, transparent 25%)`,
    backgroundSize: '20px 20px',
  },
  budget: {
    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)`,
    backgroundSize: '16px 16px',
  },
};

export const MoodCard = ({ mood, onSelect }: MoodCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const cardRef = useRef<HTMLButtonElement>(null);
  const config = getMoodConfig(mood);
  const details = moodDetails[mood];
  const rippleIdRef = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Create ripple effect
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = rippleIdRef.current++;
      
      setRipples(prev => [...prev, { x, y, id }]);
      
      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== id));
      }, 600);
    }
    
    // Delay selection to show ripple
    setTimeout(() => {
      onSelect(mood);
    }, 150);
  };

  return (
    <motion.div
      className="perspective-1000 w-full"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.button
        ref={cardRef}
        onClick={handleClick}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        className="relative w-full min-h-[160px] md:min-h-[180px] cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Ripple effects */}
        {ripples.map(ripple => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full bg-white/40 pointer-events-none z-20"
            style={{ left: ripple.x, top: ripple.y }}
            initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.6 }}
            animate={{ 
              width: 300, 
              height: 300, 
              x: -150, 
              y: -150, 
              opacity: 0 
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}

        {/* Front of card */}
        <div
          className={`absolute inset-0 mood-card mood-card-${mood} text-white flex flex-col items-center justify-center overflow-hidden`}
          style={{ 
            backfaceVisibility: 'hidden',
            ...patternStyles[mood]
          }}
        >
          {/* Pattern overlay */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={patternStyles[mood]}
          />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-3">
            {/* Animated emoji with bounce on hover */}
            <motion.span
              className="text-4xl md:text-5xl"
              animate={{ 
                y: [0, -5, 0],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              whileHover={{ 
                scale: 1.3,
                y: [0, -15, 0, -10, 0, -5, 0],
                transition: { 
                  y: { duration: 0.6, ease: "easeOut" },
                  scale: { duration: 0.2 }
                }
              }}
            >
              {config.emoji}
            </motion.span>
            <div>
              <span className="text-lg md:text-xl font-bold block">{config.label}</span>
              <span className="text-xs md:text-sm text-white/80">{config.description}</span>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className={`absolute inset-0 mood-card mood-card-${mood} text-white flex flex-col overflow-hidden`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Preview image */}
          <div className="relative h-20 overflow-hidden rounded-t-2xl">
            <img 
              src={moodImages[mood]} 
              alt={config.label}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
            <span className="absolute bottom-2 left-3 text-sm font-semibold">
              {config.emoji} {config.label}
            </span>
          </div>
          
          {/* Details */}
          <div className="flex-1 p-3 flex flex-col justify-between">
            <ul className="space-y-1">
              {details.features.map((feature, i) => (
                <li key={i} className="text-xs text-white/90 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-white/70" />
                  {feature}
                </li>
              ))}
            </ul>
            <span className="text-xs text-white/70 font-medium">{details.places}</span>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
};
