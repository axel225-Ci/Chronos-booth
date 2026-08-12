import { motion } from "motion/react";
import { Clock, Zap, History, Sparkles } from "lucide-react";

export default function TemporalJump({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 3000);
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      {/* Background Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 0.8, 0],
            x: (Math.random() - 0.5) * 800,
            y: (Math.random() - 0.5) * 800,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
          className="absolute w-2 h-2 bg-amber-400 rounded-full blur-sm"
        />
      ))}

      {/* Rotating Gears / Clocks */}
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="opacity-20"
        >
          <Clock size={400} className="text-amber-500/30" />
        </motion.div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <History size={64} className="text-amber-500 mb-4" />
          </motion.div>
          
          <h2 className="text-2xl font-mono tracking-widest text-amber-500 uppercase">
            Rerouting Timeline...
          </h2>
          <div className="mt-4 w-48 h-1 bg-zinc-900 overflow-hidden rounded-full">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1/2 h-full bg-amber-500 shadow-[0_0_10px_#f59e0b]"
            />
          </div>
          <p className="mt-6 text-zinc-500 font-mono text-xs uppercase tracking-tighter">
            Stabilizing Quantum Flux • Bypassing Paradox Logic
          </p>
        </div>
      </div>

      {/* Extreme light streaks using motion */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 1 }}
          className="w-full h-full bg-white/5"
        />
      </div>
    </motion.div>
  );
}
