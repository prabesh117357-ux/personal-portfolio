# Wordle React Clone

A responsive, single-page Wordle-style game built with React and Vite. The included puzzle answer is **CRANE** so the project can be demonstrated consistently.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Use a physical keyboard or the on-screen keys. Enter submits, Backspace deletes, and New Game resets the puzzle.

## Features

- Six guess rows with five tiles per row.
- Physical and virtual keyboard input.
- Exact-match-first duplicate letter scoring and synchronized key colors.
- Win and loss states, a solution modal, and reset control.
- Keyboard-accessible buttons and responsive layout.

## Project structure

`src/App.jsx` owns the game state and physical keyboard listener. `src/game.js` contains scoring and key-status logic. Components in `src/components` render the board, rows, tiles, keyboard, and result modal. `src/styles.css` defines the visual states.

The app uses a fixed demonstration answer instead of a dictionary or daily date service; this keeps the assignment reproducible.

## Public repository

https://github.com/prabesh117357-ux/personal-portfolio/tree/wordle-react-clone
