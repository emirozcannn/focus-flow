import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export const Controls = ({ isRunning, onStart, onPause, onReset, onSkip }: ControlsProps) => {
  return (
    <motion.div
      className="flex items-center gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Reset Button */}
      <motion.button
        onClick={onReset}
        className="w-12 h-12 rounded-full glass flex items-center justify-center
                   text-white/60 hover:text-white hover:bg-white/10 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Sıfırla"
      >
        <RotateCcw size={20} />
      </motion.button>
      
      {/* Play/Pause Button */}
      <motion.button
        onClick={isRunning ? onPause : onStart}
        className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center
                   text-white shadow-lg shadow-primary-500/30
                   hover:bg-primary-600 hover:shadow-primary-500/50 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        layout
      >
        <motion.div
          key={isRunning ? 'pause' : 'play'}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {isRunning ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
        </motion.div>
      </motion.button>
      
      {/* Skip Button */}
      <motion.button
        onClick={onSkip}
        className="w-12 h-12 rounded-full glass flex items-center justify-center
                   text-white/60 hover:text-white hover:bg-white/10 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Atla"
      >
        <SkipForward size={20} />
      </motion.button>
    </motion.div>
  );
};
