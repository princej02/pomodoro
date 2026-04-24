import PomodoroTimer from './components/PomodoroTimer'
import PomodoroSettings from './components/PomodoroSettings'
import { PomodoroProvider } from './PomodoroProvider'


export default function App() {
  return (
    <PomodoroProvider>
      <PomodoroTimer />
      <PomodoroSettings />
    </PomodoroProvider>
  )
}