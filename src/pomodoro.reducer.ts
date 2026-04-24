import type {
  PomodoroAction,
  PomodoroPhase,
  PomodoroSettings,
  PomodoroState,
} from './types'

export const initialPomodoroState: PomodoroState = {
  session: {
    phase: 'focus',
    status: 'idle',
    remainingSeconds: 25 * 60,
    completedFocusSessions: 0,
  },
  settings: {
    focusDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    browserNotification: true,
    audioTick: false,
    longBreakInterval: 4,
  },
}

export function getDurationForPhase(
  phase: PomodoroPhase,
  settings: PomodoroSettings
): number {
  switch (phase) {
    case 'focus':
      return settings.focusDuration * 60
    case 'shortBreak':
      return settings.shortBreakDuration * 60
    case 'longBreak':
      return settings.longBreakDuration * 60
  }
}

function getNextBreakPhase(
  completedFocusSessions: number,
  settings: PomodoroSettings
): PomodoroPhase {
  return completedFocusSessions % settings.longBreakInterval === 0
    ? 'longBreak'
    : 'shortBreak'
}

export function pomodoroReducer(
  state: PomodoroState,
  action: PomodoroAction
): PomodoroState {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        session: {
          ...state.session,
          status: 'running',
        },
      }

    case 'PAUSE':
      return {
        ...state,
        session: {
          ...state.session,
          status: 'paused',
        },
      }

    case 'RESET': {
      const duration = getDurationForPhase(state.session.phase, state.settings)

      return {
        ...state,
        session: {
          ...state.session,
          status: 'idle',
          remainingSeconds: duration,
        },
      }
    }

    case 'SET_PHASE': {
      const duration = getDurationForPhase(action.payload, state.settings)

      return {
        ...state,
        session: {
          ...state.session,
          phase: action.payload,
          status: 'idle',
          remainingSeconds: duration,
        },
      }
    }

    case 'UPDATE_SETTINGS': {
      const nextSettings = {
        ...state.settings,
        ...action.payload,
      }

      const nextDuration = getDurationForPhase(state.session.phase, nextSettings)

      return {
        ...state,
        settings: nextSettings,
        session: {
          ...state.session,
          remainingSeconds:
            state.session.status === 'idle'
              ? nextDuration
              : state.session.remainingSeconds,
        },
      }
    }

    case 'SKIP': {
      if (state.session.phase === 'focus') {
        const completedFocusSessions = state.session.completedFocusSessions + 1
        const nextPhase = getNextBreakPhase(
          completedFocusSessions,
          state.settings
        )

        return {
          ...state,
          session: {
            phase: nextPhase,
            status: 'idle',
            remainingSeconds: getDurationForPhase(nextPhase, state.settings),
            completedFocusSessions,
          },
        }
      }

      return {
        ...state,
        session: {
          ...state.session,
          phase: 'focus',
          status: 'idle',
          remainingSeconds: getDurationForPhase('focus', state.settings),
        },
      }
    }

    case 'TICK': {
      if (state.session.status !== 'running') {
        return state
      }

      if (state.session.remainingSeconds > 1) {
        return {
          ...state,
          session: {
            ...state.session,
            remainingSeconds: state.session.remainingSeconds - 1,
          },
        }
      }

      if (state.session.phase === 'focus') {
        const completedFocusSessions = state.session.completedFocusSessions + 1
        const nextPhase = getNextBreakPhase(
          completedFocusSessions,
          state.settings
        )

        return {
          ...state,
          session: {
            phase: nextPhase,
            status: 'idle',
            remainingSeconds: getDurationForPhase(nextPhase, state.settings),
            completedFocusSessions,
          },
        }
      }

      return {
        ...state,
        session: {
          ...state.session,
          phase: 'focus',
          status: 'idle',
          remainingSeconds: getDurationForPhase('focus', state.settings),
        },
      }
    }

    default:
      return state
  }
}