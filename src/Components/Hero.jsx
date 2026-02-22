import { motion } from 'framer-motion';

// Animation variants for floating elements
const floatingVariant = {
  initial: { y: 0 },
  animate: { 
    y: [-20, 20, -20],
    rotate: [0, 180, 360],
    transition: {
      duration: 6,
      ease: "easeInOut",
      repeat: Infinity,
    }
  }
};

const orbitVariant = {
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      ease: "linear",
      repeat: Infinity,
    }
  }
};

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 bg-[#2c1338] text-white overflow-hidden relative">
      
      {/* Background Ambient Glow (Static Base) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-[#e57cd8] opacity-15 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* TEXT CONTENT SECTION (EXACT SAME TEXT) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl z-10 relative"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          We Build <span className="text-[#e57cd8] italic">Things That Think.</span> <br/>
          And we are just getting started.
        </h1>

        <div className="space-y-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Khodiyar eSolutions is an Ahmedabad-based software product and AI services team. We are not trying to be the biggest name in the room. We are trying to be the most useful one -building AI-powered tools that do the repetitive, data-heavy, mind-numbing work so the people using them can focus on the stuff that actually needs human thinking.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            We have two tracks running at the same time: software products we are building and taking to market ourselves, and AI-powered services we offer to other builders and founders who want to move faster without losing control of what they are building.
          </motion.p>
        </div>
      </motion.div>

      {/* ANIMATED REPLACEMENT FOR THE IMAGE */}
      <motion.div 
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.8, duration: 1 }}
         className="mt-20 w-full max-w-4xl h-[400px] relative flex items-center justify-center z-10"
      >
         {/* Central Pulsing Core */}
         <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute w-32 h-32 bg-[#e57cd8]/40 rounded-full blur-[30px] z-10"
         />
         <div className="absolute w-20 h-20 bg-white/10 rounded-full backdrop-blur-md border border-[#e57cd8]/50 z-20 flex items-center justify-center shadow-[0_0_30px_#e57cd8]">
            <div className="w-4 h-4 bg-[#e57cd8] rounded-full shadow-[0_0_20px_#e57cd8]"></div>
         </div>

         {/* Orbiting Network Container */}
         <motion.div variants={orbitVariant} animate="animate" className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-[#e57cd8]/20 flex items-center justify-center">
            
            {/* Floating Node 1 */}
            <motion.div variants={floatingVariant} initial="initial" animate="animate" className="absolute top-0 left-1/4 w-8 h-8 bg-[#e57cd8] rounded-full blur-[5px] shadow-[0_0_20px_#e57cd8]" />
            <div className="absolute top-0 left-1/4 w-4 h-4 bg-white rounded-full z-30" />

            {/* Floating Node 2 */}
            <motion.div variants={floatingVariant} initial="initial" animate="animate" transition={{delay: 2}} className="absolute bottom-1/4 right-0 w-6 h-6 bg-[#e57cd8] rounded-full blur-[5px] shadow-[0_0_20px_#e57cd8]" />
            
            {/* Floating Node 3 */}
             <motion.div variants={floatingVariant} initial="initial" animate="animate" transition={{delay: 4}} className="absolute bottom-0 left-1/2 w-10 h-10 bg-[#e57cd8]/50 rounded-full blur-[10px]" />

             {/* Decorative orbital lines */}
             <div className="absolute w-[80%] h-[80%] border border-dashed border-[#e57cd8]/30 rounded-full animate-spin-slow"></div>

         </motion.div>
      </motion.div>
    </section>
  );
}