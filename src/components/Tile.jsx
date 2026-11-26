export default function Tile({ letter, status = '', active = false, revealed = false, delay = 0 }) {
  return <div className={`tile ${letter ? 'filled' : ''} ${active ? 'active' : ''} ${revealed ? `reveal ${status}` : ''}`} style={{ '--delay': `${delay}ms` }} aria-label={`${letter || 'empty'} ${status}`}>
    {letter}
  </div>;
}
