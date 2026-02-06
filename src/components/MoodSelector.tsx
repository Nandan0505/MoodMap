import { motion } from 'framer-motion';
import { MoodType, getMoodConfig } from '@/data/mockPlaces';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface MoodSelectorProps {
  onSelectMood: (mood: MoodType) => void;
  onBack: () => void;
}

const moods: MoodType[] = ['work', 'date', 'quick', 'budget'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

export const MoodSelector = ({ onSelectMood, onBack }: MoodSelectorProps) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-mood-work/10">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-mood-date/15" />
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-primary/20 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-mood-date/15 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col px-4 py-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="glass-card w-12 h-12 hover:bg-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </motion.header>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
            What's your <span className="gradient-text">vibe</span>?
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Select your mood and we'll find the perfect spots for you
          </p>
        </motion.div>
        
        {/* Mood Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 flex items-center justify-center"
        >
          <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-xl">
            {moods.map((mood) => {
              const config = getMoodConfig(mood);
              return (
                <motion.button
                  key={mood}
                  variants={cardVariants}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectMood(mood)}
                  className={`mood-card mood-card-${mood} text-white min-h-[160px] md:min-h-[180px]`}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <motion.span
                      className="text-4xl md:text-5xl"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {config.emoji}
                    </motion.span>
                    <div>
                      <span className="text-lg md:text-xl font-bold block">{config.label}</span>
                      <span className="text-xs md:text-sm text-white/80">{config.description}</span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
        
        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-2 text-muted-foreground/60 text-sm"
        >
          <MapPin className="w-4 h-4" />
          <span>Exploring places near Bangalore</span>
        </motion.div>
      </div>
    </div>
  );
};
