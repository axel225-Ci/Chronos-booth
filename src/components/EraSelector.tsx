import { History, Moon, Rocket, Music, Crown } from "lucide-react";
import { motion } from "motion/react";

export type EraId = "egypt" | "renaissance" | "space" | "jazz";

export interface Era {
  id: EraId;
  name: string;
  year: string;
  icon: any;
  color: string;
  background: string;
}

export const ERAS: Era[] = [
  {
    id: "egypt",
    name: "Ancient Kingdom",
    year: "1332 BC",
    icon: Crown,
    color: "from-amber-400 to-yellow-600",
    background: "https://images.unsplash.com/photo-1540304453527-62879f727c9a?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "renaissance",
    name: "Golden Renaissance",
    year: "1580 AD",
    icon: History,
    color: "from-red-600 to-amber-900",
    background: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "space",
    name: "Lunar Frontier",
    year: "1969 AD",
    icon: Rocket,
    color: "from-blue-400 to-indigo-900",
    background: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "jazz",
    name: "Midnight Jazz",
    year: "1925 AD",
    icon: Music,
    color: "from-purple-600 to-black",
    background: "https://images.unsplash.com/photo-1514525253344-f81bad374081?auto=format&fit=crop&q=80&w=1200",
  },
];

interface EraSelectorProps {
  selectedEra: EraId;
  onSelect: (era: EraId) => void;
}

export default function EraSelector({ selectedEra, onSelect }: EraSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8">
      {ERAS.map((era) => {
        const Icon = era.icon;
        const isSelected = selectedEra === era.id;
        
        return (
          <motion.button
            key={era.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(era.id)}
            className={`relative p-6 rounded-2xl border text-left overflow-hidden transition-all ${
              isSelected 
                ? "border-amber-500 ring-2 ring-amber-500/20 bg-zinc-900" 
                : "border-zinc-800 bg-zinc-950/50 hover:bg-zinc-900"
            }`}
          >
            <div className={`mb-3 p-3 inline-block rounded-xl bg-gradient-to-br ${era.color} text-white shadow-lg`}>
              <Icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">{era.name}</h3>
              <p className="text-xs text-zinc-500 font-mono uppercase tracking-tight">{era.year}</p>
            </div>
            
            {isSelected && (
              <motion.div
                layoutId="active-indicator"
                className="absolute top-2 right-2"
              >
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              </motion.div>
            )}
            
            <div className={`absolute bottom-0 right-0 w-16 h-16 opacity-5 pointer-events-none translate-x-4 translate-y-4`}>
                <Icon size={64} className="text-white" />
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
