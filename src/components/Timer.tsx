import { motion } from 'framer-motion';
import { SessionType, SESSION_COLORS } from '../types';

interface TimerProps {
  timeLeft: number;
  progress: number;
  sessionType: SessionType;
  isRunning: boolean;
}

export const Timer = ({ timeLeft, progress, sessionType, isRunning }: TimerProps) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const color = SESSION_COLORS[sessionType];

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow effect behind timer */}
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
        }}
        animate={{
          scale: isRunning ? [1, 1.1, 1] : 1,
          opacity: isRunning ? [0.5, 0.8, 0.5] : 0.3,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* SVG Timer Circle */}
      <svg
        className="transform -rotate-90"
        width="320"
        height="320"
        viewBox="0 0 320 320"
      >
        {/* Background circle */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="8"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx="160"
          cy="160"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 10px ${color})`,
          }}
        />
        
        {/* Progress dot */}
        <motion.circle
          cx="160"
          cy={160 - radius}
          r="6"
          fill={color}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: isRunning ? 1 : 0.5,
            scale: isRunning ? [1, 1.2, 1] : 1,
          }}
          transition={{
            duration: 1,
            repeat: isRunning ? Infinity : 0,
          }}
          style={{
            transformOrigin: '160px 160px',
            transform: `rotate(${(progress / 100) * 360}deg)`,
            filter: `drop-shadow(0 0 8px ${color})`,
          }}
        />
      </svg>
      
      {/* Time display */}
      <div className="absolute flex flex-col items-center">
        <motion.span
          className="font-display text-7xl font-bold tracking-tight"
          style={{ color }}
          key={formattedTime}
          initial={{ scale: 0.9, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {formattedTime}
        </motion.span>
        <motion.span
          className="text-white/40 text-sm mt-2 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {isRunning ? 'Devam ediyor' : 'Hazır'}
        </motion.span>
      </div>
    </div>
  );
};
