import { Pause, Play, RotateCcw, SkipForward } from "lucide-react"
import { usePomodoro } from "../PomodoroProvider"
import { Button } from "./ui/Button"
import { TimerProgress } from "./ui/timer-progress"
import { useEffect } from "react"

export default function PomodoroTimer() {
  const {
    currentPhase,
    formattedTime,
    isRunning,
    start,
    pause,
    reset,
    skip,
    setPhase,
    progress
  } = usePomodoro()

  useEffect(() => {
    const phaseLabel = {
      focus: 'Focus',
      shortBreak: 'Short Break',
      longBreak: 'Long Break',
    }[currentPhase]

    document.title = `${formattedTime} · ${phaseLabel}`

    return () => {
      document.title = 'Pomodoro' // reset on unmount
    }
  }, [currentPhase, formattedTime])

  return (
    <div className="pomodoro_container">
      <div className="pomodoro_container-phase">
        <Button type="textBtn" text="Focus" onClick={() => setPhase('focus')} isActive={currentPhase === 'focus'} />
        <Button type="textBtn" text="Short Break" onClick={() => setPhase('shortBreak')} isActive={currentPhase === 'shortBreak'} />
        <Button type="textBtn" text="Long Break" onClick={() => setPhase('longBreak')} isActive={currentPhase === 'longBreak'} />
      </div>

      <div className="pomodoro_container-timer">
        <TimerProgress time={formattedTime} progress={progress} />
      </div>

      <div className="pomodoro_container-controls">
        <Button type="iconBtn" icon={<RotateCcw />} onClick={reset} />
        {isRunning
          ? <Button type="iconBtn" icon={<Pause />} onClick={pause} />
          : <Button type="iconBtn" icon={<Play />} onClick={start} />
        }
        <Button type="iconBtn" icon={<SkipForward />} onClick={skip} />
      </div>
    </div>
  )
}