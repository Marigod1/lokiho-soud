import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Settings, 
  Gavel, 
  Shield, 
  Scale, 
  Eye, 
  ScrollText,
  Clock
} from 'lucide-react';
import { evidenceData, EvidenceItem } from './data';

const HAMMER_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3';

export default function App() {
  const [role, setRole] = useState<'Prosecution' | 'Defense' | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [intervalTime, setIntervalTime] = useState(120); // 2 minuty
  const [progress, setProgress] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(HAMMER_SOUND);
  }, []);

  // Filtrování důkazů podle vybrané role
  const filteredEvidence = evidenceData.filter(item => 
    item.category === 'Neutral' || item.category === role
  );

  const playSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play blocked', e));
    }
  }, []);

  const nextItem = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredEvidence.length);
    setProgress(0);
    playSound();
  }, [playSound, filteredEvidence.length]);

  const prevItem = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredEvidence.length) % filteredEvidence.length);
    setProgress(0);
    playSound();
  }, [playSound, filteredEvidence.length]);

  useEffect(() => {
    let timer: number;
    if (isPlaying && role) {
      timer = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextItem();
            return 0;
          }
          return prev + (100 / (intervalTime * 10)); // aktualizace každých 100ms
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, intervalTime, nextItem, role]);

  if (!role) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center mb-12"
        >
          <h1 className="font-display text-5xl md:text-7xl text-nordic-gold tracking-widest mb-4 drop-shadow-lg">
            LOKIHO SOUD
          </h1>
          <p className="text-nordic-gold/60 font-runic text-sm tracking-[0.3em]">VYBERTE SI SVOU STRANU</p>
        </motion.div>

        <div className="z-10 flex flex-col md:flex-row gap-8 w-full max-w-4xl px-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setRole('Prosecution'); playSound(); }}
            className="flex-1 runic-border glass-panel p-12 group transition-all hover:border-nordic-blood"
          >
            <Scale className="w-16 h-16 mx-auto mb-6 text-nordic-blood group-hover:scale-110 transition-transform" />
            <h2 className="font-display text-3xl text-nordic-gold mb-4 uppercase tracking-widest">Žalobce</h2>
            <p className="text-gray-400 italic">"Spravedlnost pro Baldra. Loki musí zaplatit za svou chladnokrevnou vraždu."</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setRole('Defense'); playSound(); }}
            className="flex-1 runic-border glass-panel p-12 group transition-all hover:border-blue-400"
          >
            <Shield className="w-16 h-16 mx-auto mb-6 text-blue-400 group-hover:scale-110 transition-transform" />
            <h2 className="font-display text-3xl text-nordic-gold mb-4 uppercase tracking-widest">Obhájce</h2>
            <p className="text-gray-400 italic">"Loki je pouze nástrojem osudu. Žádná jeho ruka se jmelí nedotkla."</p>
          </motion.button>
        </div>
      </div>
    );
  }

  const currentItem = filteredEvidence[currentIndex];

  const getIcon = (type: EvidenceItem['type']) => {
    switch (type) {
      case 'Indictment': return <ScrollText className="w-6 h-6" />;
      case 'Evidence': return <Eye className="w-6 h-6" />;
      case 'Witness': return <Gavel className="w-6 h-6" />;
      case 'Prosecution': return <Scale className="w-6 h-6 text-nordic-blood" />;
      case 'Defense': return <Shield className="w-6 h-6 text-blue-400" />;
      case 'Verdict': return <Gavel className="w-6 h-6 text-nordic-gold" />;
      default: return <ScrollText className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]"></div>
      </div>

      <header className="z-10 mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-5xl md:text-7xl text-nordic-gold tracking-widest mb-2 drop-shadow-lg"
        >
          LOKIHO SOUD
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-nordic-gold/60 font-runic text-sm md:text-base tracking-[0.3em]"
        >
          SLEDOVÁNÍ DŮKAZŮ
        </motion.p>
      </header>

      <main className="z-10 w-full max-w-3xl relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotateY: 10 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="runic-border glass-panel p-8 md:p-12 min-h-[400px] flex flex-col justify-center items-center text-center"
          >
            <div className="mb-6 p-4 rounded-full bg-nordic-gold/10 border border-nordic-gold/30 text-nordic-gold">
              {getIcon(currentItem.type)}
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl text-nordic-gold mb-6 uppercase tracking-wider">
              {currentItem.title}
            </h2>
            
            <div className="w-16 h-1 bg-nordic-gold/30 mb-8 rounded-full"></div>
            
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300 font-light italic">
              "{currentItem.content}"
            </p>

            <div className="mt-12 flex items-center gap-4 text-xs font-runic text-nordic-gold/40 uppercase tracking-widest">
              <span>{currentItem.type}</span>
              <span className="w-1 h-1 rounded-full bg-nordic-gold/40"></span>
              <span>{currentItem.category}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 h-1 w-full bg-nordic-gray rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-nordic-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </main>

      <footer className="z-10 mt-12 flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-4 bg-nordic-gray/50 p-2 rounded-full border border-nordic-gold/20 backdrop-blur-sm">
          <button onClick={prevItem} className="p-3 hover:bg-nordic-gold/20 rounded-full transition-colors text-nordic-gold">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={() => setIsPlaying(!isPlaying)} className="p-4 bg-nordic-gold text-nordic-dark rounded-full hover:scale-110 transition-transform shadow-lg">
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button onClick={nextItem} className="p-3 hover:bg-nordic-gold/20 rounded-full transition-colors text-nordic-gold">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <button onClick={() => setShowSettings(true)} className="p-3 bg-nordic-gray/50 hover:bg-nordic-gold/20 rounded-full transition-colors text-nordic-gold border border-nordic-gold/20">
          <Settings className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 text-nordic-gold/60 font-runic text-xs tracking-widest bg-nordic-gray/30 px-4 py-2 rounded-full border border-nordic-gold/10">
          <Clock className="w-4 h-4" />
          <span>{currentIndex + 1} / {filteredEvidence.length}</span>
        </div>
      </footer>

      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="runic-border glass-panel p-8 w-full max-w-md">
              <h3 className="font-display text-2xl text-nordic-gold mb-6 uppercase tracking-wider">Nastavení</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-runic text-nordic-gold/60 mb-2 uppercase tracking-widest">
                    Interval automatického posunu ({intervalTime}s)
                  </label>
                  <input type="range" min="5" max="120" step="5" value={intervalTime} onChange={(e) => setIntervalTime(parseInt(e.target.value))} className="w-full accent-nordic-gold" />
                  <div className="flex justify-between text-[10px] text-nordic-gold/40 mt-1">
                    <span>5s</span>
                    <span>120s</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-nordic-gold/10">
                  <button onClick={() => setShowSettings(false)} className="w-full py-3 bg-nordic-gold text-nordic-dark font-display text-lg uppercase tracking-widest hover:bg-nordic-gold/80 transition-colors">
                    Zavřít
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
