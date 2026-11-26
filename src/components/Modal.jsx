export default function Modal({ status, solution, onReset }) {
  if (status === 'IN_PROGRESS') return null;
  const won = status === 'WON';
  return <div className="modal-backdrop" role="presentation"><section className="modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
    <button className="close" onClick={onReset} aria-label="Close">×</button>
    <div className="modal-icon">{won ? '🎉' : '🌱'}</div>
    <p className="eyebrow">{won ? 'A lovely solve' : 'Next time'}</p>
    <h2 id="result-title">{won ? 'Brilliant!' : 'Puzzle complete'}</h2>
    <p>{won ? 'You found today’s word.' : 'The word was'} {!won && <strong className="solution">{solution}</strong>}</p>
    <button className="play-again" onClick={onReset}>Play again</button>
  </section></div>;
}
