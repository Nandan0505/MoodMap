import { MoodType, getMoodConfig } from '@/data/mockPlaces';

interface MoodSelectorProps {
  onSelectMood: (mood: MoodType) => void;
}

const moods: MoodType[] = ['work', 'date', 'quick', 'budget'];

export const MoodSelector = ({ onSelectMood }: MoodSelectorProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center mb-12 animate-fade-up">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
          What's your <span className="bg-clip-text text-transparent bg-gradient-to-r from-mood-work via-mood-date to-mood-quick">mood</span>?
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Tell us how you're feeling and we'll find the perfect spot for you in Bangalore
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg">
        {moods.map((mood, index) => {
          const config = getMoodConfig(mood);
          return (
            <button
              key={mood}
              onClick={() => onSelectMood(mood)}
              className={`mood-button ${config.className} text-white opacity-0 animate-scale-in stagger-${index + 1}`}
              style={{ animationFillMode: 'forwards' }}
            >
              <div className="flex flex-col items-center text-center gap-2">
                <span className="text-4xl md:text-5xl">{config.emoji}</span>
                <span className="text-lg md:text-xl font-bold">{config.label}</span>
                <span className="text-xs md:text-sm opacity-90">{config.description}</span>
              </div>
            </button>
          );
        })}
      </div>
      
      <div className="mt-12 flex items-center gap-2 text-muted-foreground text-sm animate-fade-up" style={{ animationDelay: '0.3s' }}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>Exploring places near Bangalore</span>
      </div>
    </div>
  );
};
