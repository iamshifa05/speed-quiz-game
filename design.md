# Speed Quiz - Mobile App Design

## Overview
A fast-paced trivia game where players have **5 seconds** to answer multiple-choice questions. The app is designed for one-handed usage in portrait orientation (9:16) with a focus on quick, addictive gameplay.

## Screen List

1. **Home Screen** — Main entry point with game start button and high score display
2. **Game Screen** — Active quiz gameplay with timer, question, and answer options
3. **Game Over Screen** — Final score, high score comparison, and restart option
4. **Settings Screen** — Difficulty selection, sound toggle, and app info

## Primary Content and Functionality

### Home Screen
- **Logo/Title** — "Speed Quiz" centered at top
- **High Score Display** — Shows user's best score prominently
- **Play Button** — Large, tappable button to start a new game
- **Settings Icon** — Top-right corner to access settings
- **Difficulty Badge** — Shows current difficulty level (Easy, Medium, Hard)

### Game Screen
- **Timer** — Countdown from 5 seconds (large, red when < 2 seconds)
- **Question Text** — Centered, readable question (math or general knowledge)
- **Current Score** — Top-left corner showing points earned so far
- **Question Counter** — Top-right showing "Question X of Y"
- **Answer Options** — 4 multiple-choice buttons (A, B, C, D)
- **Feedback** — Brief flash (green for correct, red for incorrect)

### Game Over Screen
- **Final Score** — Large, prominent display
- **High Score Comparison** — "New High Score!" or "Your Best: XXX"
- **Stats** — Correct answers / Total questions
- **Restart Button** — Large button to play again
- **Home Button** — Return to home screen

### Settings Screen
- **Difficulty Selector** — Radio buttons (Easy, Medium, Hard)
- **Sound Toggle** — Switch for sound effects on/off
- **About** — App version and credits
- **Back Button** — Return to home

## Key User Flows

### Flow 1: Start a Game
1. User taps "Play" on Home Screen
2. Game Screen appears with first question
3. Timer starts counting down from 5 seconds
4. User selects an answer (A, B, C, or D)
5. Brief feedback (green/red flash)
6. Next question loads automatically
7. Repeat until time runs out or user completes all questions
8. Game Over Screen appears

### Flow 2: Change Difficulty
1. User taps Settings icon on Home Screen
2. Settings Screen opens
3. User selects difficulty level (Easy, Medium, Hard)
4. Changes are saved immediately
5. User taps Back to return to Home Screen
6. Next game will use the new difficulty

### Flow 3: View High Score
1. User opens app (Home Screen visible)
2. High score is displayed prominently
3. User can start a new game to try to beat it

## Color Choices

| Element | Color | Purpose |
| :--- | :--- | :--- |
| **Primary (Accent)** | #0a7ea4 (Teal Blue) | Buttons, highlights, active states |
| **Background** | #ffffff (Light) / #151718 (Dark) | Screen background |
| **Surface** | #f5f5f5 (Light) / #1e2022 (Dark) | Cards, answer buttons |
| **Text (Foreground)** | #11181C (Light) / #ECEDEE (Dark) | Primary text |
| **Text (Muted)** | #687076 (Light) / #9BA1A6 (Dark) | Secondary text, labels |
| **Success** | #22C55E (Green) | Correct answer feedback |
| **Error** | #EF4444 (Red) | Incorrect answer feedback, timer warning |
| **Border** | #E5E7EB (Light) / #334155 (Dark) | Dividers, button borders |

## Typography & Spacing

- **Title Font Size** — 32px (bold)
- **Question Font Size** — 18px (medium weight)
- **Answer Button Font Size** — 16px (medium weight)
- **Timer Font Size** — 48px (bold, extra large)
- **Padding** — 16px standard, 24px for major sections
- **Border Radius** — 12px for buttons and cards

## Interaction Patterns

- **Button Press Feedback** — Scale 0.97 + light haptic feedback
- **Timer Warning** — Red color when < 2 seconds remain
- **Answer Selection** — Immediate visual feedback (green/red flash)
- **Screen Transitions** — Smooth fade between screens
