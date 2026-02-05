 import { motion } from 'framer-motion';
 import { MapPin } from 'lucide-react';
 import { Button } from './ui/button';
 
 interface LandingPageProps {
   onGetStarted: () => void;
 }
 
 export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
   return (
     <div className="min-h-screen relative overflow-hidden bg-background">
       {/* Animated gradient background */}
       <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background to-mood-date/20" />
       
       {/* Floating orbs */}
       <motion.div
         className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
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
         className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-mood-date/20 blur-3xl"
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
         className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-mood-work/15 blur-3xl"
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
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
             className="relative"
           >
             {/* Glow effect behind icon */}
             <div className="absolute inset-0 bg-primary/40 blur-2xl rounded-full scale-150" />
             
             {/* Icon container */}
             <div className="relative glass-card w-28 h-28 md:w-36 md:h-36 flex items-center justify-center">
               <div className="relative">
                 <MapPin className="w-14 h-14 md:w-20 md:h-20 text-primary" strokeWidth={1.5} />
                 <motion.span
                   className="absolute -bottom-1 -right-1 text-2xl md:text-3xl"
                   animate={{ rotate: [0, 10, -10, 0] }}
                   transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                 >
                   😊
                 </motion.span>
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
           <span className="gradient-text">MoodSpot</span>
         </motion.h1>
 
         {/* Tagline */}
         <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.4 }}
           className="text-lg md:text-xl text-muted-foreground max-w-md text-center mb-12"
         >
           Your mood, your spot. Find places that match your vibe.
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
           <MapPin className="w-4 h-4" />
           Discover places based on how you feel
         </motion.p>
       </div>
     </div>
   );
 };