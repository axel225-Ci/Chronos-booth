import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Zap, Clock, Maximize2, History as HistoryIcon, User, Sparkles } from "lucide-react";
import CameraView from "./components/CameraView";
import EraSelector, { EraId, ERAS } from "./components/EraSelector";
import TemporalJump from "./components/TemporalJump";
import ResultView from "./components/ResultView";

type AppState = "idle" | "capturing" | "jumping" | "result";

export default function App() {
  const [state, setState] = useState<AppState>("idle");
  const [selectedEra, setSelectedEra] = useState<EraId>("egypt");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = (image: string) => {
    setCapturedImage(image);
    setState("jumping");
  };

  const currentEra = ERAS.find(e => e.id === selectedEra)!;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-500">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-900/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: "linear-gradient(#f59e0b 1px, transparent 1px), linear-gradient(90deg, #f59e0b 1px, transparent 1px)", backgroundSize: "40px 40px" }} 
        />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-mono tracking-widest uppercase mb-8"
          >
            <Clock size={14} className="animate-spin-slow" />
            Temporal Distortion Detected
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-4 italic group">
            CHRONOS
            <span className="text-amber-500 inline-block transition-transform group-hover:scale-110">BOOTH</span>
          </h1>
          <p className="max-w-xl text-zinc-400 text-lg leading-relaxed">
            Harness the power of the quantum field to replicate your presence across the threads of time.
          </p>
        </header>

        <AnimatePresence mode="wait">
          {state === "idle" || state === "capturing" ? (
            <motion.div
              key="camera-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-12"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-transparent to-blue-500 opacity-20 blur-xl rounded-3xl" />
                <CameraView onCapture={handleCapture} />
              </div>

              <section className="relative bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <HistoryIcon className="text-amber-500" />
                    <h2 className="text-xl font-bold font-mono uppercase tracking-tighter">Target Destination</h2>
                  </div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest bg-zinc-800/50 px-3 py-1 rounded-full">
                    Quantum Drift: 0.003
                  </div>
                </div>
                
                <EraSelector selectedEra={selectedEra} onSelect={setSelectedEra} />
                
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-zinc-950/40 rounded-2xl border border-zinc-800/50">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-zinc-800">
                      <Maximize2 size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white capitalize">{selectedEra} Atmosphere</h4>
                      <p className="text-xs text-zinc-500">Light conditions and chemical signatures calibrated for {currentEra.year}.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-zinc-800">
                      <User size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Likeness Integration</h4>
                      <p className="text-xs text-zinc-500">Neural mapping will attempt to preserve your identity during translation.</p>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : state === "jumping" ? (
            <motion.div key="jump-state">
              <TemporalJump onComplete={() => setState("result")} />
            </motion.div>
          ) : (
            <motion.div
              key="result-state"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex flex-col items-center gap-6 mb-12 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full border border-amber-500/20">
                  <Sparkles className="text-amber-500" size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tighter italic">CHRONOLOGICAL ARTIFACT</h2>
                  <p className="font-mono text-zinc-500 text-xs uppercase tracking-[0.3em]">Temporal sync successful • Location: {currentEra.name}</p>
                </div>
              </div>
              
              <ResultView 
                capturedImage={capturedImage!} 
                eraId={selectedEra} 
                onReset={() => {
                  setCapturedImage(null);
                  setState("idle");
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Info */}
        <footer className="mt-24 pt-12 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-8 text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <span>Built with Quantum Core v4.2</span>
            <span className="w-1 h-1 bg-zinc-800 rounded-full" />
            <span>Secure Tunnel: Encrypted</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Zap size={10} className="text-amber-500" /> Zero Paradox Guaranteed</span>
            <span className="text-zinc-800">© 3026 Chronos Systems</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

