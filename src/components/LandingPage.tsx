 import { motion } from 'framer-motion';
 import { Button } from './ui/button';
 
 interface LandingPageProps {
   onGetStarted: () => void;
 }
 
 export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
   return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-mood-work/10">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-mood-date/15" />
        
        {/* Floating orbs - Softer & Friendlier */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/25 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-mood-date/25 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-mood-quick/20 blur-3xl"
          animate={{
            x: [0, 20, 0],
            y: [0, 40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
 
       {/* Content */}
       <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
         {/* Animated Logo */}
         <motion.div
           initial={{ opacity: 0, y: 30, scale: 0.8 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="mb-6"
         >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative cursor-pointer"
            whileHover={{ 
              scale: 1.1,
              rotate: [0, -5, 5, -5, 0],
              transition: { rotate: { duration: 0.5 } }
            }}
          >
            {/* Glow effect behind icon */}
           <motion.div 
             className="absolute inset-0 bg-gradient-to-br from-primary/40 to-mood-date/30 blur-3xl rounded-full scale-[2]"
             animate={{ 
               scale: [2, 2.3, 2],
               opacity: [0.4, 0.6, 0.4]
             }}
             transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           />
            
           {/* Logo container */}
           <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
             {/* Outer ring */}
             <motion.div
               className="absolute inset-0 rounded-full border-2 border-primary/40"
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             />
             
             {/* Inner glowing circle */}
             <div className="absolute inset-3 md:inset-4 rounded-full bg-gradient-to-br from-white/80 to-primary/10 backdrop-blur-xl border border-white/50 shadow-lg" />
             
             {/* Map pin with integrated mood face */}
             <div className="relative z-10">
               {/* Custom map pin SVG */}
               <svg 
                 viewBox="0 0 64 80" 
                 className="w-16 h-20 md:w-20 md:h-24 drop-shadow-lg"
                 fill="none"
                >
                 {/* Pin body gradient */}
                 <defs>
                   <linearGradient id="pinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                     <stop offset="0%" stopColor="hsl(280, 85%, 65%)" />
                     <stop offset="100%" stopColor="hsl(220, 90%, 56%)" />
                   </linearGradient>
                 </defs>
                 
                 {/* Pin shape */}
                 <path 
                   d="M32 0C14.327 0 0 14.327 0 32c0 24 32 48 32 48s32-24 32-48C64 14.327 49.673 0 32 0z" 
                   fill="url(#pinGradient)"
                 />
                 
                 {/* Inner circle (face background) - now white/light */}
                 <circle cx="32" cy="28" r="18" fill="white" />
                 
                 {/* Happy face */}
                 {/* Eyes */}
                 <circle cx="24" cy="24" r="3" fill="hsl(280, 85%, 55%)" />
                 <circle cx="40" cy="24" r="3" fill="hsl(280, 85%, 55%)" />
                 
                 {/* Smile */}
                 <path 
                   d="M22 32 Q32 42 42 32" 
                   stroke="hsl(280, 85%, 55%)" 
                   strokeWidth="3" 
                   strokeLinecap="round"
                   fill="none"
                 />
               </svg>
               
               {/* Sparkle effects */}
               <motion.div
                 className="absolute -top-1 -right-1 text-lg"
                 animate={{ 
                   scale: [1, 1.3, 1],
                   opacity: [0.8, 1, 0.8]
                 }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               >
                 ✨
               </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
 
         {/* App Name */}
         <motion.h1
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="text-5xl md:text-7xl font-black tracking-tight mb-4"
         >
          <span className="gradient-text">MoodMap</span>
         </motion.h1>
 
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-md text-center mb-12"
        >
          We map your mood to your destination
        </motion.p>
 
         {/* CTA Button */}
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.6 }}
         >
           <Button
             onClick={onGetStarted}
             size="lg"
             className="relative group overflow-hidden px-8 py-6 text-lg font-semibold rounded-2xl bg-primary hover:bg-primary/90 transition-all duration-300"
           >
             <motion.span
               className="absolute inset-0 bg-gradient-to-r from-primary via-mood-date to-primary bg-[length:200%_100%]"
               animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             />
             <span className="relative z-10 flex items-center gap-2">
               Find My Spot
               <motion.span
                 animate={{ x: [0, 4, 0] }}
                 transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
               >
                 →
               </motion.span>
             </span>
           </Button>
         </motion.div>
 
         {/* Bottom text */}
         <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.6, delay: 0.8 }}
           className="absolute bottom-8 text-sm text-muted-foreground/60 flex items-center gap-2"
         >
          <span>📍</span>
           Discover places based on how you feel
         </motion.p>
       </div>
     </div>
   );
 };