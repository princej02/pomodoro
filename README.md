# Pomodoro Timer - Frontend Project

## 📋 Overview

This is a Pomodoro timer web application built with React and TypeScript. It helps users manage their work sessions and breaks using the Pomodoro Technique - a time management method that breaks work into focused intervals with short breaks in between.

## 🌐 Live Site

**Try it out here:** https://pomodoro.princej02-dev.workers.dev

## ✨ Features

- **Three Timer Phases**: Focus (25 min), Short Break (5 min), Long Break (15 min)
- **Visual Progress Indicator**: Circular SVG progress ring that fills as time passes
- **Interactive Controls**: Play, pause, reset, and skip buttons
- **Phase Selection**: Easy switching between focus and break modes
- **Settings Dialog**: Customizable duration for each timer phase
- **Responsive Design**: Works on different screen sizes
- **Dark Mode Support**: Follows system color scheme preferences
- **Browser Tab Title**: Shows current time and phase in the browser tab

## 🛠 Tech Stack

- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Lucide React** - Beautiful SVG icons
- **CSS** - Styled with nested SCSS syntax

## 📁 Project Structure

```
src/
├── App.tsx                 # Main app component
├── PomodoroProvider.tsx     # Context provider for global state
├── pomodoro.reducer.ts     # Reducer for state management
├── types.ts                # TypeScript type definitions
├── index.css              # Global styles
├── main.tsx               # App entry point
└── components/
    ├── PomodoroTimer.tsx    # Main timer display component
    ├── PomodoroSettings.tsx # Settings dialog component
    └── ui/
        ├── Button.tsx       # Reusable button component
        └── timer-progress.tsx # SVG progress ring component
```

## 🔑 Key Components

### PomodoroProvider
Context provider that manages all timer logic using `useReducer`. It handles:
- Starting/pausing the timer
- Ticking down seconds
- Switching between phases
- Updating settings
- Calculating progress

### TimerProgress
SVG-based circular progress indicator that:
- Shows remaining time in MM:SS format
- Displays a filled ring that grows as time passes
- Has a subtle background circle for contrast
- Includes drop shadow for visual prominence

### PomodoroSettings
Modal dialog where users can customize:
- Focus duration (1-60 minutes)
- Short break duration (1-30 minutes)
- Long break duration (1-60 minutes)
- Includes accessibility features like ARIA labels and keyboard navigation

### Button
Reusable button component with two variants:
- **textBtn**: For phase selection (shows active state in purple)
- **iconBtn**: For control actions (play, pause, reset, skip)

## 🚀 How It Works

1. **State Management**: Uses React's `useReducer` hook to manage timer state
2. **Ticker**: Sets up a 1-second interval when timer is running
3. **Progress Calculation**: Tracks elapsed time and displays it as a filled circle
4. **Phase Transitions**: Automatically switches between focus and breaks
5. **Settings Persistence**: Can adjust durations mid-session (applies on next phase)

### State Actions
- `START` - Begin the timer
- `PAUSE` - Pause the timer
- `RESET` - Reset timer to full duration
- `SKIP` - Jump to next phase
- `TICK` - Decrease time by 1 second
- `SET_PHASE` - Switch between focus/breaks
- `UPDATE_SETTINGS` - Adjust timer durations

## 🎨 UI/UX Highlights

- **Large, Bold Timer Display**: 52px text, easy to read from a distance
- **Active State Indication**: Phase buttons highlight in purple when selected
- **Smooth Animations**: Progress ring animates smoothly with CSS transitions
- **Accessibility**: Full ARIA labels, semantic HTML, keyboard navigation
- **Dark Theme**: Cohesive color scheme with good contrast

## 🔧 Development Notes

### What I Fixed/Improved

1. **Progress Calculation Bug** ✅
   - **Issue**: Timer progress was going too fast and inverted
   - **Cause**: Calculating progress in minutes instead of seconds
   - **Fix**: Multiply duration by 60 to get total seconds: `1 - (remainingSeconds / totalSeconds)`

2. **UI Enhancements** ✅
   - Made timer text larger (52px) and bolder for better visibility
   - Increased SVG size from 200x200px to 360x360px
   - Added drop shadow to make the timer stand out
   - Improved button styling with consistent sizing and hover states

3. **Settings Implementation** ✅
   - Added working form with input fields for all three durations
   - Proper labels and help text for each field
   - Min/max constraints on inputs

4. **Accessibility** ✅
   - Added ARIA labels to all buttons
   - Proper form semantics with fieldset/legend
   - Focus-visible states for keyboard users
   - Semantic HTML elements

## 💡 Lessons Learned

- **SVG Circles**: Understanding stroke-dasharray and stroke-dashoffset for creating progress indicators
- **React Context**: Managing complex state that multiple components need access to
- **CSS Animations**: Smooth transitions work better with `transition: all 0.15s ease`
- **Accessibility First**: Adding ARIA labels and semantic HTML from the start is easier than retrofitting
- **Type Safety**: TypeScript catches errors early with proper type definitions

## 🎯 Future Improvements

- Add sound notifications when sessions complete
- Store user preferences in localStorage
- Add session history/statistics
- Long break interval customization (currently hardcoded to 4)
- Theme switcher (light/dark manual override)
- Keyboard shortcuts (spacebar to play/pause, etc.)

## 🏃 Getting Started

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build
```

Visit `http://localhost:5173` to see the app.

---

