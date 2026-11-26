export default function Modal({ status, solution, onReset }) {
  if (status === 'IN_PROGRESS') return null;
  const won = status === 'WON';
  return <div className="modal-backdrop" role="presentation"><section className="modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
    <button className="close" onClick={onReset} aria-label="Close">×</button>
    <h2 id="result-title">{won ? 'You win' : 'Game over'}</h2>
    <p>{won ? 'You guessed the word.' : 'The word was'} {!won && <strong className="solution">{solution}</strong>}</p>
    <button className="play-again" onClick={onReset}>Play again</button>
  </section></div>;
}
