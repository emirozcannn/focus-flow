import { motion } from 'framer-motion';
import { Target, Clock, Zap } from 'lucide-react';

interface StatsProps {
  completedSessions: number;
  totalFocusTime: number;
}

export const Stats = ({ completedSessions, totalFocusTime }: StatsProps) => {
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}s ${minutes}dk`;
    }
    return `${minutes}dk`;
  };

  const stats = [
    {
      icon: Target,
      label: 'Tamamlanan',
      value: completedSessions.toString(),
      color: '#d946ef',
    },
    {
      icon: Clock,
      label: 'Toplam Süre',
      value: formatTime(totalFocusTime),
      color: '#22c55e',
    },
    {
      icon: Zap,
      label: 'Seri',
      value: Math.min(completedSessions, 4).toString(),
      color: '#f59e0b',
    },
  ];

  return (
    <motion.div
      className="flex gap-4 mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="glass rounded-2xl p-4 min-w-[100px] text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 * index }}
          whileHover={{ scale: 1.05, y: -2 }}
        >
          <stat.icon
            size={20}
            className="mx-auto mb-2 opacity-80"
            style={{ color: stat.color }}
          />
          <div
            className="font-display text-2xl font-bold"
            style={{ color: stat.color }}
          >
            {stat.value}
          </div>
          <div className="text-white/40 text-xs mt-1 uppercase tracking-wider">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
