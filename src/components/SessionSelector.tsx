import { motion } from 'framer-motion';
import { SessionType, SESSION_LABELS } from '../types';

interface SessionSelectorProps {
  currentSession: SessionType;
  onSelect: (type: SessionType) => void;
}

export const SessionSelector = ({ currentSession, onSelect }: SessionSelectorProps) => {
  const sessions: SessionType[] = ['focus', 'shortBreak', 'longBreak'];

  return (
    <motion.div
      className="flex gap-2 p-1.5 glass rounded-full"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {sessions.map((session) => (
        <motion.button
          key={session}
          onClick={() => onSelect(session)}
          className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-300
                     ${currentSession === session ? 'text-white' : 'text-white/50 hover:text-white/70'}`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {currentSession === session && (
            <motion.div
              className="absolute inset-0 bg-primary-500 rounded-full shadow-lg shadow-primary-500/30"
              layoutId="activeSession"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">{SESSION_LABELS[session]}</span>
        </motion.button>
      ))}
    </motion.div>
  );
};
