export type SessionType = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerState {
  timeLeft: number;
  isRunning: boolean;
  sessionType: SessionType;
  completedSessions: number;
}

export interface TimerSettings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsBeforeLongBreak: number;
}

export const DEFAULT_SETTINGS: TimerSettings = {
  focusDuration: 25 * 60, // 25 minutes
  shortBreakDuration: 5 * 60, // 5 minutes
  longBreakDuration: 15 * 60, // 15 minutes
  sessionsBeforeLongBreak: 4,
};

export const SESSION_LABELS: Record<SessionType, string> = {
  focus: 'Odaklan',
  shortBreak: 'Kısa Mola',
  longBreak: 'Uzun Mola',
};

export const SESSION_COLORS: Record<SessionType, string> = {
  focus: '#d946ef',
  shortBreak: '#22c55e',
  longBreak: '#3b82f6',
};
