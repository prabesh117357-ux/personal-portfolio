const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Keyboard({ statuses, onKey }) {
  return <div className="keyboard" aria-label="On-screen keyboard">
    {ROWS.map((row, rowIndex) => <div className="key-row" key={row}>
      {rowIndex === 2 && <button className="key wide" onClick={() => onKey('ENTER')}>ENTER</button>}
      {[...row].map(letter => <button key={letter} className={`key ${statuses[letter] || ''}`} onClick={() => onKey(letter)} aria-label={letter}>{letter}</button>)}
      {rowIndex === 2 && <button className="key wide backspace" onClick={() => onKey('BACKSPACE')} aria-label="Backspace">⌫</button>}
    </div>)}
  </div>;
}
