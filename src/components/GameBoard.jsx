import Row from './Row.jsx';
import { ROWS } from '../game.js';

export default function GameBoard({ pastGuesses, currentGuess, results, currentRow }) {
  return <section className="board" aria-label="Six row word puzzle board">
    {Array.from({ length: ROWS }, (_, i) => {
      const submitted = i < pastGuesses.length;
      return <Row key={i} guess={submitted ? pastGuesses[i] : i === currentRow ? currentGuess : ''}
        result={submitted ? results[i] : []} active={i === currentRow && !submitted} submitted={submitted} />;
    })}
  </section>;
}
