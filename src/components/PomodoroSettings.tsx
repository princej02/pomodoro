import { Settings, X } from "lucide-react"
import { usePomodoro } from "../PomodoroProvider"

export default function PomodoroSettings() {
  const { settings, updateSettings } = usePomodoro()

  const handleSettingChange = (key: string, value: number) => {
    updateSettings({ [key]: value })
  }

  return (
    <div className="settings_container">
      <button 
        popoverTarget="my-dialog" 
        className="setting-btn"
        aria-label="Open settings"
        aria-expanded="false"
        aria-controls="my-dialog"
      >
        <Settings size={24} />
      </button>

      <dialog 
        id="my-dialog" 
        popover="auto"
        aria-labelledby="settings-title"
      >
        <div className="settings_form">
          <div className="settings_form-header">
            <h2 id="settings-title">Settings</h2>
            <button 
              popoverTarget="my-dialog" 
              popoverTargetAction="hide"
              aria-label="Close settings"
              className="settings_close-btn"
            >
              <X size={20} />
            </button>
          </div>

          <fieldset className="settings_fieldset">
            <legend>Timer Duration (minutes)</legend>
            
            <div className="settings_field">
              <label htmlFor="focus-duration">Focus Duration</label>
              <div className="settings_input-group">
                <input
                  id="focus-duration"
                  type="number"
                  min="1"
                  max="60"
                  value={settings.focusDuration}
                  onChange={(e) => handleSettingChange('focusDuration', Number(e.target.value))}
                  aria-describedby="focus-help"
                />
                <span className="settings_value">{settings.focusDuration}m</span>
              </div>
              <small id="focus-help">How long to focus before taking a break</small>
            </div>

            <div className="settings_field">
              <label htmlFor="short-break">Short Break Duration</label>
              <div className="settings_input-group">
                <input
                  id="short-break"
                  type="number"
                  min="1"
                  max="30"
                  value={settings.shortBreakDuration}
                  onChange={(e) => handleSettingChange('shortBreakDuration', Number(e.target.value))}
                  aria-describedby="short-break-help"
                />
                <span className="settings_value">{settings.shortBreakDuration}m</span>
              </div>
              <small id="short-break-help">Quick break between focus sessions</small>
            </div>

            <div className="settings_field">
              <label htmlFor="long-break">Long Break Duration</label>
              <div className="settings_input-group">
                <input
                  id="long-break"
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreakDuration}
                  onChange={(e) => handleSettingChange('longBreakDuration', Number(e.target.value))}
                  aria-describedby="long-break-help"
                />
                <span className="settings_value">{settings.longBreakDuration}m</span>
              </div>
              <small id="long-break-help">Extended break after multiple focus sessions</small>
            </div>
          </fieldset>
        </div>
      </dialog>
    </div>
  )
}