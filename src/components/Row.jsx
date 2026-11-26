import Tile from './Tile.jsx';
import { COLUMNS } from '../game.js';

export default function Row({ guess = '', result = [], active = false, submitted = false }) {
  return <div className={`row ${active ? 'current-row' : ''}`}>
    {Array.from({ length: COLUMNS }, (_, i) => <Tile key={i} letter={guess[i] || ''} status={result[i]} active={active && Boolean(guess[i])} revealed={submitted} delay={i * 180} />)}
  </div>;
}
