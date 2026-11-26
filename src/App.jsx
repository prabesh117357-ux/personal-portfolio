import { useCallback, useEffect, useMemo, useState } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import Modal from './components/Modal.jsx';
import { evaluateGuess, mergeKeyStatuses, ROWS, SOLUTION } from './game.js';

const newGame = () => ({ currentGuess: '', pastGuesses: [], results: [], status: 'IN_PROGRESS', message: '' });

export default function App() {
  const [game, setGame] = useState(newGame);
  const [toast, setToast] = useState('');
  const notify = useCallback((text) => {
    setToast(text);
    window.setTimeout(() => setToast(''), 1600);
  }, []);

  const onKey = useCallback((key) => {
    setGame(previous => {
      if (previous.status !== 'IN_PROGRESS') return previous;
      if (key === 'BACKSPACE') return { ...previous, currentGuess: previous.currentGuess.slice(0, -1), message: '' };
      if (key === 'ENTER') {
        if (previous.currentGuess.length !== 5) { notify('Not enough letters'); return previous; }
        const result = evaluateGuess(previous.currentGuess);
        const pastGuesses = [...previous.pastGuesses, previous.currentGuess];
        const status = previous.currentGuess === SOLUTION ? 'WON' : pastGuesses.length === ROWS ? 'LOST' : 'IN_PROGRESS';
        return { ...previous, currentGuess: '', pastGuesses, results: [...previous.results, result], status, message: '' };
      }
      if (/^[a-z]$/i.test(key) && previous.currentGuess.length < 5) return { ...previous, currentGuess: previous.currentGuess + key.toUpperCase(), message: '' };
      return previous;
    });
  }, [notify]);

  useEffect(() => {
    const handleKeydown = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') { event.preventDefault(); onKey('ENTER'); }
      else if (event.key === 'Backspace') { event.preventDefault(); onKey('BACKSPACE'); }
      else if (/^[a-z]$/i.test(event.key)) onKey(event.key);
    };
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [onKey]);

  const keyStatuses = useMemo(() => mergeKeyStatuses(game.pastGuesses), [game.pastGuesses]);
  const reset = () => { setGame(newGame()); setToast(''); };

  return <main className="app-shell">
    <header className="topbar">
      <div className="brand-mark" aria-hidden="true">W</div>
      <div><p className="kicker">THE DAILY WORD GAME</p><h1>Wordle</h1></div>
      <button className="help-button" onClick={() => notify('Guess the five-letter word in six tries.')}>?</button>
    </header>
    <div className="game-meta"><span>NO. 026</span><span className="meta-dot"/><span>TAKE A BREATH, TAKE A GUESS</span></div>
    <div className="game-area">
      <GameBoard pastGuesses={game.pastGuesses} currentGuess={game.currentGuess} results={game.results} currentRow={game.pastGuesses.length} />
      <div className="keyboard-wrap"><Keyboard statuses={keyStatuses} onKey={onKey} /></div>
      <p className="hint">{toast || (game.status === 'IN_PROGRESS' ? 'A little word, a little wonder.' : 'Your next puzzle is waiting.')}</p>
    </div>
    <footer><span>MADE FOR A MOMENT OF PAUSE</span><button onClick={reset}>NEW GAME ↗</button></footer>
    <Modal status={game.status} solution={SOLUTION} onReset={reset} />
  </main>;
}
