export type PomodoroPhase = 'focus' | 'shortBreak' | 'longBreak'

export type PomodoroStatus = 'idle' | 'running' | 'paused'

export type PomodoroSettings = {
  focusDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  browserNotification: boolean
  audioTick: boolean
  longBreakInterval: number
}

export type Session = {
  phase: PomodoroPhase
  status: PomodoroStatus
  remainingSeconds: number
  completedFocusSessions: number
}

export type PomodoroState = {
  session: Session
  settings: PomodoroSettings
}

export type PomodoroAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESET' }
  | { type: 'SKIP' }
  | { type: 'TICK' }
  | { type: 'SET_PHASE'; payload: PomodoroPhase }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<PomodoroSettings> }