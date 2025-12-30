import { useState, useEffect, useCallback, useRef } from 'react';
import { SessionType, TimerState, DEFAULT_SETTINGS } from '../types';

const STORAGE_KEY = 'focus-flow-stats';

interface StoredStats {
  completedSessions: number;
  totalFocusTime: number;
  lastSessionDate: string;
}

const getStoredStats = (): StoredStats => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error reading stats:', e);
  }
  return { completedSessions: 0, totalFocusTime: 0, lastSessionDate: '' };
};

const saveStats = (stats: StoredStats): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Error saving stats:', e);
  }
};

export const useTimer = () => {
  const [state, setState] = useState<TimerState>({
    timeLeft: DEFAULT_SETTINGS.focusDuration,
    isRunning: false,
    sessionType: 'focus',
    completedSessions: getStoredStats().completedSessions,
  });

  const [totalFocusTime, setTotalFocusTime] = useState(getStoredStats().totalFocusTime);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleB0HS7/kzLJwOSFps+m9ex0aZq7oqGEOErPsq2I7CxCx86l4SiQPr++iaVcwA6jsn4OHgH1zjZGMfmt9n8/Uu5hsRi5LlMnAqYNjPyQtZp/BtJFUJBVGk8+1m2U4LTeX19O1eD8PDjW/7OW9fzwCCzHM8+7Kij8BD0zT6+LAeygAIWns8+K/cxoEM5D38+G5YwQCJpr+/+rCbQcBD43//+zHdAoBCHv///3MfhQBBGj///vLfRkBAmL+//jJfR0BAFz9/fXGfSAB/1X7+/PEfSMB/lD5+fHCfCYB/kz39/DAeyoB/kn19e++ejAB/kfz8+28eTYB/kXx8eu6eDsB/kTv7+m4d0AB/kPt7ee2dUUB/kLr6+W0c0oB/kHp6eOycU8B/kDn5+GwblQB');
  }, []);

  // Play notification sound
  const playSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  // Show browser notification
  const showNotification = useCallback((title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/timer.svg' });
    }
  }, []);

  // Request notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Get duration for session type
  const getDuration = useCallback((type: SessionType): number => {
    switch (type) {
      case 'focus':
        return DEFAULT_SETTINGS.focusDuration;
      case 'shortBreak':
        return DEFAULT_SETTINGS.shortBreakDuration;
      case 'longBreak':
        return DEFAULT_SETTINGS.longBreakDuration;
    }
  }, []);

  // Handle session completion
  const handleSessionComplete = useCallback(() => {
    playSound();
    
    if (state.sessionType === 'focus') {
      const newCompletedSessions = state.completedSessions + 1;
      const newTotalFocusTime = totalFocusTime + DEFAULT_SETTINGS.focusDuration;
      
      // Save to localStorage
      saveStats({
        completedSessions: newCompletedSessions,
        totalFocusTime: newTotalFocusTime,
        lastSessionDate: new Date().toISOString(),
      });
      
      setTotalFocusTime(newTotalFocusTime);

      // Determine next break type
      const nextSessionType: SessionType = 
        newCompletedSessions % DEFAULT_SETTINGS.sessionsBeforeLongBreak === 0
          ? 'longBreak'
          : 'shortBreak';

      showNotification(
        '🎉 Seans Tamamlandı!',
        nextSessionType === 'longBreak' 
          ? 'Harika iş! Şimdi uzun bir mola zamanı.'
          : 'İyi iş! Kısa bir mola al.'
      );

      setState(prev => ({
        ...prev,
        isRunning: false,
        completedSessions: newCompletedSessions,
        sessionType: nextSessionType,
        timeLeft: getDuration(nextSessionType),
      }));
    } else {
      showNotification('⏰ Mola Bitti!', 'Odaklanma zamanı!');
      
      setState(prev => ({
        ...prev,
        isRunning: false,
        sessionType: 'focus',
        timeLeft: getDuration('focus'),
      }));
    }
  }, [state.sessionType, state.completedSessions, totalFocusTime, getDuration, playSound, showNotification]);

  // Timer tick
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (state.isRunning && state.timeLeft > 0) {
      interval = setInterval(() => {
        setState(prev => ({
          ...prev,
          timeLeft: prev.timeLeft - 1,
        }));
      }, 1000);
    } else if (state.isRunning && state.timeLeft === 0) {
      handleSessionComplete();
    }

    return () => clearInterval(interval);
  }, [state.isRunning, state.timeLeft, handleSessionComplete]);

  // Control functions
  const start = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: true }));
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      isRunning: false,
      timeLeft: getDuration(prev.sessionType),
    }));
  }, [getDuration]);

  const skip = useCallback(() => {
    handleSessionComplete();
  }, [handleSessionComplete]);

  const setSessionType = useCallback((type: SessionType) => {
    setState(prev => ({
      ...prev,
      isRunning: false,
      sessionType: type,
      timeLeft: getDuration(type),
    }));
  }, [getDuration]);

  // Calculate progress percentage
  const progress = ((getDuration(state.sessionType) - state.timeLeft) / getDuration(state.sessionType)) * 100;

  return {
    ...state,
    totalFocusTime,
    progress,
    start,
    pause,
    reset,
    skip,
    setSessionType,
  };
};
