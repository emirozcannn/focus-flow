import { motion } from 'framer-motion';
import { Timer } from './components/Timer';
import { Controls } from './components/Controls';
import { Stats } from './components/Stats';
import { SessionSelector } from './components/SessionSelector';
import { useTimer } from './hooks/useTimer';
import { Github, Heart } from 'lucide-react';

function App() {
  const {
    timeLeft,
    isRunning,
    sessionType,
    completedSessions,
    totalFocusTime,
    progress,
    start,
    pause,
    reset,
    skip,
    setSessionType,
  } = useTimer();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-4">
      {/* Background Elements */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="noise-overlay" />
      
      {/* Main Content */}
      <motion.main
        className="relative z-10 flex flex-col items-center gap-8 max-w-lg w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.header
          className="text-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Focus Flow
          </h1>
          <p className="text-white/40 text-sm">
            Odaklan. Çalış. Başar.
          </p>
        </motion.header>

        {/* Session Selector */}
        <SessionSelector
          currentSession={sessionType}
          onSelect={setSessionType}
        />
        
        {/* Timer */}
        <Timer
          timeLeft={timeLeft}
          progress={progress}
          sessionType={sessionType}
          isRunning={isRunning}
        />
        
        {/* Controls */}
        <Controls
          isRunning={isRunning}
          onStart={start}
          onPause={pause}
          onReset={reset}
          onSkip={skip}
        />
        
        {/* Stats */}
        <Stats
          completedSessions={completedSessions}
          totalFocusTime={totalFocusTime}
        />

        {/* Tips */}
        <motion.div
          className="glass rounded-2xl p-4 w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/50 text-sm">
            💡 <span className="text-white/70">İpucu:</span> Her 4 odaklanma seansından sonra 
            uzun bir mola al. Bu teknik üretkenliğini artırır!
          </p>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-4 flex items-center gap-2 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span>Made with</span>
        <Heart size={14} className="text-primary-500 fill-primary-500" />
        <span>by</span>
        <a
          href="https://github.com/emirozcannn"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-white/60 transition-colors"
        >
          <Github size={14} />
          <span>emirozcannn</span>
        </a>
      </motion.footer>
    </div>
  );
}

export default App;
