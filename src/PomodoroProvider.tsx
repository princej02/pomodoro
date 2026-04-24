/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import { initialPomodoroState, pomodoroReducer } from './pomodoro.reducer'
import type {
  PomodoroPhase,
  PomodoroSettings,
  PomodoroState,
} from './types'

type PomodoroContextValue = {
  session: PomodoroState['session']
  settings: PomodoroSettings
  currentPhase: PomodoroPhase
  currentStatus: PomodoroState['session']['status']
  remainingSeconds: number
  progress: number
  formattedTime: string
  isRunning: boolean
  isPaused: boolean
  isIdle: boolean
  isFocus: boolean
  isBreak: boolean
  start: () => void
  pause: () => void
  reset: () => void
  skip: () => void
  setPhase: (phase: PomodoroPhase) => void
  updateSettings: (settings: Partial<PomodoroSettings>) => void
}

const PomodoroContext = createContext<PomodoroContextValue | null>(null)

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

type PomodoroProviderProps = {
  children: React.ReactNode
}

export function PomodoroProvider({ children }: PomodoroProviderProps) {
  const [state, dispatch] = useReducer(pomodoroReducer, initialPomodoroState)

  useEffect(() => {
    if (state.session.status !== 'running') {
      return
    }

    const intervalId = window.setInterval(() => {
      dispatch({ type: 'TICK' })
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [state.session.status])

  const value = useMemo<PomodoroContextValue>(() => {
    const { session, settings } = state

    const totalDurationInMinutes =
      session.phase === 'focus'
        ? settings.focusDuration
        : session.phase === 'shortBreak'
          ? settings.shortBreakDuration
          : settings.longBreakDuration
    const totalSeconds = totalDurationInMinutes * 60

    return {
      session,
      settings,
      currentPhase: session.phase,
      currentStatus: session.status,
      remainingSeconds: session.remainingSeconds,
      formattedTime: formatTime(session.remainingSeconds),
      progress: 1 - (session.remainingSeconds / totalSeconds),
      isRunning: session.status === 'running',
      isPaused: session.status === 'paused',
      isIdle: session.status === 'idle',
      isFocus: session.phase === 'focus',
      isBreak: session.phase === 'shortBreak' || session.phase === 'longBreak',
      start: () => dispatch({ type: 'START' }),
      pause: () => dispatch({ type: 'PAUSE' }),
      reset: () => dispatch({ type: 'RESET' }),
      skip: () => dispatch({ type: 'SKIP' }),
      setPhase: (phase) => dispatch({ type: 'SET_PHASE', payload: phase }),
      updateSettings: (settingsUpdate) =>
        dispatch({ type: 'UPDATE_SETTINGS', payload: settingsUpdate }),
    }
  }, [state])

  return (
    <PomodoroContext.Provider value={value}>
      {children}
    </PomodoroContext.Provider>
  )
}

export function usePomodoro() {
  const context = useContext(PomodoroContext)

  if (!context) {
    throw new Error('usePomodoro must be used within a PomodoroProvider')
  }

  return context
}